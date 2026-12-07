# S01-C1: Việc đến hạn hôm nay

## Phân tích từng dòng sai của diff

1. **Dòng `const today = now.toISOString().slice(0, 10);`**
   - Sai vì `toISOString()` lấy ngày theo giờ UTC (chậm hơn giờ Việt Nam 7 tiếng) thay vì giờ máy (`todayLocal(now)`).
   - Hậu quả: khi chạy vào sáng sớm trước 07:00 ở Việt Nam (ví dụ `06:30` ngày `08/12`), hàm lấy nhầm ngày hôm trước (`2026-12-07` theo UTC), nên hiện sai việc; còn ở múi giờ âm như New York vào tối muộn (ví dụ `23:30` ngày `06/12`) lại bị nhảy sang ngày hôm sau (`2026-12-07`).

2. **Dòng `return tasks.filter(t => t.due === today);`**
   - Sai vì thiếu điều kiện kiểm tra việc chưa xong (`!t.done`), chỉ so sánh ngày hạn `t.due === today`.
   - Hậu quả: những việc đã hoàn thành nhưng có hạn là hôm nay (như `T5` ngày `07/12` hoặc `T3` ngày `06/12`) vẫn bị đưa vào danh sách "Hôm nay cần xong", trái với định nghĩa của chị Linh.

## Bản đã sửa

- Dùng `const today = todayLocal(now);` để luôn lấy ngày theo giờ máy ở mọi múi giờ.
- Lọc `tasks.filter(t => !t.done && t.due === today)` để chỉ lấy các việc chưa xong có hạn đúng bằng hôm nay.
