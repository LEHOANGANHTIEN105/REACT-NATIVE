# BÀI TẬP 02 – ỨNG DỤNG SỔ TAY CÁ NHÂN (MY NOTEBOOK)

## 1. Link ứng dụng Expo

https://snack.expo.dev/@anhtien_105/notebookapp

## 2. Các chức năng chính

- Thêm nhật ký mới.
- Chỉnh sửa nhật ký đã tạo.
- Xóa nhật ký và xác nhận trước khi xóa.
- Tìm kiếm nhật ký theo tiêu đề và nội dung.
- Phân loại nhật ký theo danh mục.
- Hiển thị danh sách nhật ký bằng FlatList.
- Lưu dữ liệu nhật ký vào file `notes.json`.
- Tự động đọc dữ liệu khi mở ứng dụng.
- Sao lưu dữ liệu vào file `backup_notes.json`.
- Khôi phục dữ liệu từ bản sao lưu.
- Xóa toàn bộ dữ liệu nhật ký.
- Thống kê số lượng nhật ký theo từng danh mục.
- Xử lý trường hợp file dữ liệu không tồn tại hoặc dữ liệu không hợp lệ.

## 3. Các thư viện và API sử dụng

- `expo-file-system`: Đọc, ghi và quản lý file dữ liệu.
- `FlatList`: Hiển thị danh sách nhật ký.
- `useState`: Quản lý trạng thái ứng dụng.
- `useEffect`: Tải dữ liệu khi mở ứng dụng.
- `Alert`: Hiển thị thông báo và xác nhận thao tác.
- `Modal`: Hiển thị biểu mẫu thêm, sửa và quản lý dữ liệu.
- `StyleSheet`: Thiết kế giao diện ứng dụng.

## 4. Các component trong ứng dụng

| Component | Chức năng |
|---|---|
| Header | Hiển thị tiêu đề ứng dụng |
| SummaryCard | Hiển thị tổng quan số lượng nhật ký |
| CategoryFilter | Lọc nhật ký theo danh mục |
| SearchBar | Tìm kiếm nhật ký |
| NoteCard | Hiển thị thông tin từng nhật ký |
| EmptyState | Hiển thị khi chưa có nhật ký |
| NoteFormModal | Form thêm và chỉnh sửa nhật ký |
| BackupModal | Sao lưu, khôi phục và xóa dữ liệu |
| HomeScreen | Màn hình danh sách nhật ký |
| StatisticsScreen | Màn hình thống kê nhật ký |

## 5. Thay đổi giao diện và mã nguồn

### 5.1. Giao diện tổng thể

- Sử dụng tông màu xanh dương nhạt kết hợp màu kem.
- Thiết kế giao diện đơn giản, hiện đại và dễ sử dụng.
- Bố trí các thành phần rõ ràng.
- Sử dụng biểu tượng để giúp người dùng dễ nhận biết chức năng.
- Thiết kế giao diện phù hợp với màn hình điện thoại.

<img src="images/giao-dien-tong-the.jpg" width="500">

### 5.2. Component Header

- Hiển thị tên ứng dụng My Diary.
- Bố trí tiêu đề và biểu tượng nhật ký.
- Tạo giao diện thân thiện với người dùng.

<img src="images/01-header.jpg" width="500">

### 5.3. Component SummaryCard

- Hiển thị tổng số nhật ký.
- Giúp người dùng theo dõi số lượng ghi chú hiện có.
- Trình bày thông tin tổng quan trên màn hình chính.

<img src="images/02-summary.jpg" width="500">

### 5.4. Component CategoryFilter

- Hiển thị các danh mục nhật ký.
- Lọc nhật ký theo danh mục được chọn.
- Các danh mục gồm: Học tập, Công việc, Cá nhân, Cảm xúc, Kỷ niệm và Khác.

<img src="images/03-category-filter.png" width="500">

### 5.5. Component SearchBar

- Thêm ô tìm kiếm nhật ký.
- Tìm kiếm theo tiêu đề và nội dung.
- Hiển thị danh sách kết quả phù hợp với từ khóa.

<img src="images/04-searchbar.jpg" width="500">

### 5.6. Component NoteCard

- Hiển thị tiêu đề nhật ký.
- Hiển thị nội dung và danh mục.
- Hiển thị ngày cập nhật.
- Bố trí chức năng chỉnh sửa và xóa nhật ký.

<img src="images/05-note-card.jpg" width="500">

### 5.7. Component NoteFormModal

- Nhập tiêu đề nhật ký.
- Nhập nội dung nhật ký.
- Lựa chọn danh mục.
- Hỗ trợ thêm nhật ký mới và chỉnh sửa nhật ký đã có.
- Lưu thông tin nhật ký vào bộ nhớ thiết bị.

<img src="images/06-note-form.jpg" width="500">

### 5.8. Component EmptyState

- Hiển thị thông báo khi danh sách chưa có nhật ký.
- Giúp giao diện không bị trống khi chưa có dữ liệu.

<img src="images/07-empty-state.jpg" width="500">

### 5.9. Component BackupModal

- Sao lưu dữ liệu nhật ký.
- Khôi phục dữ liệu từ file sao lưu.
- Xóa toàn bộ dữ liệu nhật ký.
- Hiển thị các lựa chọn quản lý dữ liệu.

<img src="images/08-backup-modal.jpg" width="500">

### 5.10. Component StatisticsScreen

- Hiển thị tổng số nhật ký.
- Thống kê số lượng nhật ký theo từng danh mục.
- Hiển thị tỷ lệ nhật ký của từng danh mục.
- Giúp người dùng theo dõi và quản lý nhật ký thuận tiện hơn.

<img src="images/09-statistics.jpg" width="500">

## 6. Hình ảnh kết quả ứng dụng

**Hình 1: Màn hình chính**

<img src="images/10-home-screen.jpg" width="500">

**Hình 2: Màn hình thêm nhật ký**

<img src="images/11-add-note.jpg" width="500">

**Hình 3: Màn hình chỉnh sửa nhật ký**

<img src="images/12-edit-note.jpg" width="500">

**Hình 4: Chức năng tìm kiếm nhật ký**

<img src="images/13-search-note.jpg" width="500">

**Hình 5: Chức năng lọc theo danh mục**

<img src="images/14-filter-category.jpg" width="500">

**Hình 6: Chức năng xác nhận xóa nhật ký**

<img src="15-delete-confirm.jpg" width="500">

**Hình 7: Chức năng sao lưu dữ liệu**

<img src="images/16-backup.jpg" width="500">

**Hình 8: Chức năng khôi phục dữ liệu**

<img src="images/17-restore.jpg" width="500">

## 7. Kiểm thử ứng dụng

Ứng dụng được kiểm thử với các trường hợp sau:

- Thêm ít nhất 10 nhật ký.
- Thực hiện sao lưu dữ liệu.
- Xóa dữ liệu hiện tại.
- Kiểm tra chức năng khôi phục.
