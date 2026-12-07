# S01-S1: Thiết kế định nghĩa "việc trong tuần"

## 1. Định nghĩa

> **Việc trong tuần là việc chưa xong, có ngày hạn, và có ngày hạn nằm từ Thứ Hai đến hết Chủ Nhật của tuần lịch hiện tại theo giờ của máy.**

## 2. Vì sao chọn định nghĩa này

- Khớp thói quen làm việc đầu tuần của chị Linh ("Thứ Hai nào mình cũng muốn xem việc trong tuần"): tuần lịch cố định từ Thứ Hai đến hết Chủ Nhật giúp nhìn trọn các việc cần hoàn thành trong tuần làm việc đó.
- Loại bỏ việc đã xong (`done: true`) để danh sách chỉ tập trung vào những việc còn phải xử lý.
- Loại bỏ việc quá hạn từ các tuần trước (`due < Thứ Hai tuần này`) vì nhóm đã có riêng bộ lọc "Quá hạn" (`overdue`), tránh lẫn việc tồn cũ với kế hoạch tuần mới.
- Loại bỏ việc chưa có hạn (`due === null`) vì chưa xác định tuần thực hiện.
- Dùng `todayLocal` và cộng/trừ ngày theo lịch máy (`new Date(year, month, date + offset)`) nên không bị lệch khi chạy vào sáng sớm trước 07:00 hoặc qua ranh giới tháng/năm.

## 3. Các cách hiểu khác đã loại và lý do

1. **Tính 7 ngày trượt tính từ hôm nay (`today` đến `today + 6`)**
   - *Lý do loại*: Nếu chị Linh xem vào giữa tuần (ví dụ Thứ Tư), danh sách sẽ kéo dài sang tận Thứ Ba tuần sau, không còn là "việc trong tuần" cố định từ Thứ Hai đến Chủ Nhật.
2. **Tính tuần theo chuẩn Chủ Nhật – Thứ Bảy (`getDay()` từ `0` đến `6`)**
   - *Lý do loại*: Theo lịch làm việc tại Việt Nam, Thứ Hai là ngày đầu tuần và Chủ Nhật là ngày cuối tuần; nếu tính từ Chủ Nhật thì việc cuối tuần trước (`T1`, Chủ Nhật `06/12`) sẽ bị gộp vào tuần `07/12`, gây nhầm lẫn ranh giới tuần.
3. **Gộp cả việc quá hạn tuần trước hoặc việc đã xong vào danh sách tuần**
   - *Lý do loại*: Việc đã xong (`T3`, `T5`) không cần làm lại, còn việc quá hạn đã có mục `overdue` riêng; gộp chung sẽ làm loãng danh sách việc cần làm trong tuần hiện tại.

## 4. Giải thích nhanh bảng trường hợp (`cases`)

- `Chủ Nhật 06/12 22:00` và `Thứ Hai 07/12 06:30`: kiểm tra hai phía ranh giới đầu tuần (`30/11–06/12` chỉ có `T1`, sang `07/12` chỉ còn `T2,T4,T6`), đồng thời hàng `06:30` bắt lỗi dùng giờ UTC (theo UTC lúc đó vẫn là `06/12`).
- `Thứ Hai 07/12 09:00`: kiểm tra giờ ban ngày bình thường, loại được `T5` (`done: true`), `T1` (tuần trước) và `T8` (`due: null`).
- `Chủ Nhật 13/12 21:00` và `Thứ Hai 14/12 06:30`: kiểm tra hai phía ranh giới cuối tuần (`13/12` vẫn thuộc tuần `07/12–13/12`, sang `14/12` lúc `06:30` đã sang tuần mới và vẫn đúng dù chạy trước `07:00`).
- `Chủ Nhật 03/01 20:00` và `Thứ Hai 04/01 09:00`: kiểm tra ranh giới tuần vắt qua hai năm (`28/12/2026–03/01/2027` chứa `T7` ngày `01/01/2027`, sang `04/01/2027` thì rỗng `''`).
