# S01-P3: Nhật ký phản biện báo cáo tuần

## 1. Bảng nhật ký Giữ - Sửa - Loại bỏ

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `src/filters.js` dòng 1–6 (`todayLocal`) | Giữ | Lấy ngày hôm nay theo giờ máy (`getFullYear`, `getMonth() + 1`, `getDate()`), không dùng giờ UTC. | Chạy lúc `06:30 07/12` vẫn ra `Quá hạn 1 · Gần nhất: Họp nhóm`, không bị lệch sang ngày `06/12`. |
| `src/filters.js` dòng 9 (`overdue`) | Sửa | Dùng `t.due <= today` làm gộp nhầm việc hạn hôm nay (`T2`) vào quá hạn; đổi thành `t.due && t.due < today`. | Trước sửa: `npm test` fail 2/4 (`'T1,T2' !== 'T1'`, `'2 quá hạn' !== '1 quá hạn'`). Sau sửa: `npm test` đạt `tests 4, pass 4, fail 0`. |
| `src/report.js` dòng 5–8 (`today`, `done`, `late`, `noDue`) | Giữ | Tái sử dụng `todayLocal` và `overdue`, tính đúng số việc đã xong và chưa có hạn (`!t.due`). | `node thu_bao_cao.js` in `Tổng 4 · Xong 1 · Quá hạn 1 · Chưa có hạn 1`. |
| `src/report.js` dòng 9–10 (`tasks.sort` và `localeCompare`) | Sửa | `tasks.sort(...)` làm biến đổi mảng `tasks` gốc (ảnh hưởng màn hình lịch sử) và `a.due.localeCompare(b.due)` văng lỗi với việc `due: null` (`T4`); sửa bằng cách `filter` ra mảng mới `upcoming` (`!t.done && t.due && t.due >= today`) rồi mới `sort` và lấy `upcoming[0]`. | Trước sửa: `node thu_bao_cao.js` lỗi `TypeError: Cannot read properties of null (reading 'localeCompare')`. Sau sửa: `Trước: T1,T2,T3,T4` và `Sau: T1,T2,T3,T4`, kết quả `Gần nhất: Họp nhóm`; thử mảng đảo thứ tự `A,B,C` vẫn giữ nguyên `Order: A,B,C` và chọn đúng `Sớm`. |
| `src/report.js` dòng 11–12 (`nextTitle` và chuỗi trả về) | Giữ | Định dạng đủ 5 thông tin theo yêu cầu và xử lý an toàn khi `next` rỗng (`'không có'`). | Chạy `weeklyReport(tasks, new Date(2026, 11, 10, 9, 0))` trả về `Tổng 4 · Xong 1 · Quá hạn 2 · Chưa có hạn 1 · Gần nhất: không có`. |
| `src/app.js` dòng 1–6 | Giữ | Chỉ gọi `renderTitle(tasks, now)` và `weeklyReport(tasks, now)` theo giờ máy, đúng phạm vi báo cáo tuần. | `node src/app.js` chạy không lỗi và in đúng 2 dòng kết quả. |
| Đề xuất sửa `test/filters.test.js` hoặc chỉ vá `a.due \|\| ''` ngay trong `tasks.sort(...)` | Loại bỏ | Sửa test làm che giấu lỗi ở `overdue`; còn vá `a.due \|\| ''` ngay trên `tasks.sort(...)` vẫn làm thay đổi thứ tự mảng `tasks` gốc. | Giữ nguyên toàn bộ `test/*.test.js` mà `npm test` vẫn qua `4/4`; `node thu_bao_cao.js` giữ nguyên `Trước: T1,T2,T3,T4` và `Sau: T1,T2,T3,T4`. |

## 2. Lịch sử commit trong `todo-app`

```text
b2d2178 (HEAD -> main) Sửa lỗi overdue và lỗi crash/đổi thứ tự mảng gốc trong weeklyReport
afdedda Bản agent giao: thêm báo cáo tuần
```

## 3. Kiểm chứng cuối cùng

- `git status --short`: sạch (không in gì).
- `npm test`: `tests 4`, `pass 4`, `fail 0`.
- `node thu_bao_cao.js`:

```text
Trước: T1,T2,T3,T4
Tổng 4 · Xong 1 · Quá hạn 1 · Chưa có hạn 1 · Gần nhất: Họp nhóm
Sau: T1,T2,T3,T4
```
