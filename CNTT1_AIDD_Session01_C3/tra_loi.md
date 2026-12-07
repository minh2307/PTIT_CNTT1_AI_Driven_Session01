# S01-C3: Bảng trường hợp cho bộ lọc sắp đến hạn

| Tên hàng | Thời điểm | Mong đợi | Lý do chọn |
|---|---|---|---|
| A 09:00 07/12 | `new Date(2026, 11, 7, 9, 0)` | `'T2,T4,T6'` | Kiểm tra giờ ban ngày bình thường khi có đủ việc hạn hôm nay (`T2`), việc hạn ngày mai (`T4`, `T6`) và việc đã xong hạn hôm nay (`T5`), giúp bắt lỗi quên lọc `!done` hoặc chỉ lấy một trong hai ngày. |
| B 06:30 07/12 | `new Date(2026, 11, 7, 6, 30)` | `'T2,T4,T6'` | Kiểm tra lúc sáng sớm trước 07:00 (giờ Việt Nam là `07/12` nhưng giờ UTC vẫn là `06/12`), giúp bắt bản sai lấy ngày theo UTC thay vì giờ máy. |
| C 09:00 31/12 | `new Date(2026, 11, 31, 9, 0)` | `'T7'` | Kiểm tra ranh giới cuối tháng và cuối năm (`31/12/2026` sang `01/01/2027` của `T7`), giúp bắt bản sai tính ngày mai bằng cách cộng `1` trực tiếp vào số ngày (`2026-12-32`). |
| D 09:00 05/12 | `new Date(2026, 11, 5, 9, 0)` | `'T1'` | Kiểm tra trường hợp chỉ có việc hạn ngày mai (`T1` chưa xong, `T3` đã xong) và không có việc hạn hôm nay, giúp bắt lỗi quên kiểm tra trạng thái chưa xong ở nhánh ngày mai hoặc chỉ lọc hạn hôm nay. |
| E 15:00 10/12 | `new Date(2026, 11, 10, 15, 0)` | `''` | Kiểm tra ngày không có việc nào sắp đến hạn (kết quả rỗng `''`), giúp bắt lỗi lấy nhầm việc quá hạn (`T1-T6`), việc năm sau (`T7`) hoặc việc không có hạn (`T8`). |
