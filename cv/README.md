# RenderCV starter

Setup RenderCV 2.8 với theme `engineeringresumes`, dùng YAML mẫu chính thức.
Toàn bộ tên, công ty, trường học và số liệu trong `CV.yaml` là dữ liệu ví dụ.

## Sửa nội dung

Mở `cv/CV.yaml`:

- `cv`: thông tin cá nhân và các mục nội dung.
- `design`: font, màu, khoảng cách và bố cục.
- `locale`: ngôn ngữ và cách hiển thị ngày tháng.

Xóa các mục hướng dẫn hoặc ví dụ không dùng trong `cv.sections`.

## Xuất PDF

Chạy từ thư mục gốc repo bằng PowerShell hoặc CMD:

```powershell
.\cv\render.cmd
```

Tự động xuất lại khi lưu YAML:

```powershell
.\cv\render.cmd -Watch
```

Kết quả nằm trong `cv/rendercv_output/`: PDF, ảnh preview từng trang,
Typst, Markdown và HTML. Thư mục này không được Git theo dõi.

Chế độ `-Watch` không tạo lại PNG vì trình xem ảnh trên Windows có thể khóa
ảnh đang mở, gây lỗi `WinError 5: Access is denied`. PDF vẫn được cập nhật.
Để tạo lại ảnh preview, đóng ảnh PNG rồi chạy `.\cv\render.cmd` không có `-Watch`.

## Cài trên máy mới

Cần Python 3.12 trở lên. Chạy một lần để cài dependencies cục bộ vào `.tools/rendercv`:

```powershell
.\cv\render.cmd -Setup
```

Có thể chỉ định Python:

```powershell
.\cv\render.cmd -Setup -Python "C:\path\to\python.exe"
```

Script dùng Python đi kèm Codex nếu có, hoặc `python` trên PATH.
File `render.cmd` gọi PowerShell trực tiếp và cho phép chạy script trong tiến trình
đó; không đổi execution policy của hệ thống.
Lần xuất đầu tiên cần mạng để Typst tải gói hỗ trợ.

- [RenderCV source](https://github.com/rendercv/rendercv)
- [Tài liệu](https://docs.rendercv.com/)
