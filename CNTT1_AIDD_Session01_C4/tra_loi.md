# S01-C4: Quay lui mà giữ dòng của mình

## 1. Dựng repo luyện tập

Chạy trong `C4/starter`:

```bash
node tao_repo.js
```

Kết quả:

```text
Đã dựng repo todo-c4:
96ea9bb Thêm hàm đánh dấu việc đã xong (4/4 test)
 M src/app.js
 M src/tasks.js
 M test/filters.test.js
```

## 2. Kiểm tra các tệp đã thay đổi và chạy test ban đầu

Chạy trong `C4/todo-c4`:

```bash
git status --short
```

Kết quả:

```text
 M src/app.js
 M src/tasks.js
 M test/filters.test.js
```

Xem chi tiết thay đổi bằng `git diff`:

```bash
git diff
```

- `src/app.js`: chỉ có dòng Nam thêm: `+console.log('Cập nhật lúc', new Date().toLocaleString('vi-VN'));`
- `src/tasks.js`: agent đổi `due` thành `dueDate`.
- `test/filters.test.js`: agent sửa kỳ vọng từ `'T1'` thành `''`.

Chạy `npm test` khi chưa sửa lại:

```text
ℹ tests 4
ℹ pass 2
ℹ fail 2
```

## 3. Hoàn tác phần agent sửa, giữ lại dòng của Nam

Chỉ khôi phục 2 tệp do agent sửa (`src/tasks.js` và `test/filters.test.js`), không dùng `git restore .` để tránh mất dòng của Nam trong `src/app.js`:

```bash
git restore src/tasks.js test/filters.test.js
```

Kiểm tra lại trạng thái và test:

```bash
git status --short
# M src/app.js

npm test
# ℹ tests 4
# ℹ pass 4
# ℹ fail 0
```

## 4. Commit dòng của Nam

```bash
git add src/app.js
git commit -m "In thời điểm cập nhật"
```

Kết quả:

```text
[main 06e1f3d] In thời điểm cập nhật
 1 file changed, 1 insertion(+)
```

## 5. Kiểm tra kết quả cuối cùng trong `C4/todo-c4`

- `git log --oneline`:

```text
06e1f3d (HEAD -> main) In thời điểm cập nhật
96ea9bb Thêm hàm đánh dấu việc đã xong (4/4 test)
```

- `git status --short`: không in gì (working tree clean).
- `npm test`: `ℹ tests 4`, `ℹ pass 4`, `ℹ fail 0`.
