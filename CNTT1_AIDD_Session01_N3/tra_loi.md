# S01-N3: Giữ phần đúng phạm vi, bỏ phần thừa

## 1. Bảng quyết định từng tệp

| Tệp / Thư mục | Giữ hay bỏ | Lý do | Lệnh đã dùng |
|---|---|---|---|
| `src/filters.js` | Giữ | Đổi `t.due` thành `t.dueDate`, đúng phạm vi yêu cầu. | `git diff src/filters.js` rồi `git add src/filters.js` |
| `src/tasks.js` | Giữ | Đổi thuộc tính `due:` thành `dueDate:`, đúng phạm vi yêu cầu. | `git diff src/tasks.js` rồi `git add src/tasks.js` |
| `src/app.js` | Bỏ | Agent tự ý thêm dòng `console.log('Ứng dụng Todo, bản 1.0.1');` ngoài phạm vi. | `git restore src/app.js` |
| `package.json` | Bỏ | Agent tự ý thêm `"version": "1.0.1"` ngoài phạm vi. | `git restore package.json` |
| `src/tasks.backup.js` | Bỏ | Tệp sao lưu thừa do agent tự tạo (chưa được theo dõi trong git). | `rm src/tasks.backup.js` |
| `data/tasks.json` | Giữ nguyên (ngoài git) | Dữ liệu thật của nhóm, nằm trong `data/` được `.gitignore` bỏ qua nên không đưa vào commit và không xóa. | `git check-ignore -v data/tasks.json` |

## 2. Các lệnh kiểm tra và commit

```bash
git status --short --ignored
git diff
git restore package.json src/app.js
rm src/tasks.backup.js
git add src/filters.js src/tasks.js
git commit -m "Đổi tên trường ngày hạn thành dueDate"
```

## 3. Kết quả thực tế sau khi hoàn tất

- `git show --stat HEAD`:

```text
commit 0dd850f539a7efe53c2401b01143193f0c175f1d (HEAD -> main)
Author: minh2307 <minh23923@example.com>
Date:   Mon Dec 7 09:29:03 2026 +0700

    Đổi tên trường ngày hạn thành dueDate

 src/filters.js | 2 +-
 src/tasks.js   | 6 +++---
 2 files changed, 4 insertions(+), 4 deletions(-)
```

- `git status --short --ignored`:

```text
!! data/
```

- `npm test`:

```text
ℹ tests 4
ℹ pass 4
ℹ fail 0
```
