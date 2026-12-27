# Lộ trình React

Ứng dụng học React theo [ROADMAP.md](ROADMAP.md). Mỗi dòng `- [ ]` trong roadmap là một bài học.

## Chạy

Cần Node.js 22.22 trở lên (khuyến nghị bản LTS 24) và pnpm qua Corepack.

```sh
pnpm install
pnpm dev
```

| Lệnh              | Việc                          |
| ----------------- | ----------------------------- |
| `pnpm dev`        | Chạy ở máy                    |
| `pnpm lesson 2.5` | Tạo khung cho bài 2.5         |
| `pnpm check`      | Lint, format và kiểm tra kiểu |
| `pnpm format`     | Tự sửa lint và format         |
| `pnpm build`      | Build production vào `dist/`  |

## Học một bài

1. Mở bài trên ứng dụng để lấy mã bài, ví dụ `2.5`.
2. Chạy `pnpm lesson 2.5`. Muốn tự đặt tên thư mục: `pnpm lesson 2.5 use-effect`.
3. Viết ghi chú vào `lesson.md`, code thử vào `Demo.tsx`. Bài không cần demo thì xoá `Demo.tsx`.
4. Tự giải thích lại được thì đổi `[ ]` thành `[x]` trong `ROADMAP.md`. Tiến độ trên ứng dụng cập nhật theo.

## Cấu trúc

```
ROADMAP.md            Nguồn duy nhất: giai đoạn, bài học, tiến độ
templates/lesson/     Mẫu cho bài mới
scripts/new-lesson.ts Lệnh pnpm lesson
src/
  roadmap/            Đọc ROADMAP.md thành dữ liệu có kiểu
  lessons/            Mỗi bài một thư mục: <mã bài>-<tên>/
    registry.ts       Tự tìm và tải nội dung bài
  routes/             Các trang
  components/         Thành phần dùng chung
```

## Lưu ý khi sửa ROADMAP.md

Mã bài lấy theo thứ tự dòng trong giai đoạn hoặc mục con. Khi thêm bài, hãy thêm vào **cuối** danh sách. Chèn vào giữa hoặc đổi thứ tự sẽ làm lệch mã, khi đó phải đổi tên các thư mục trong `src/lessons/` theo.
