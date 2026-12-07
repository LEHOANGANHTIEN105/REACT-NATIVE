# BÀI TẬP 06 – XÂY DỰNG ỨNG DỤNG QUẢN LÝ GHI CHÚ OFFLINE 

## 1. Link ứng dụng Expo

https://snack.expo.dev/@anhtien_105/offlinenoteapp

## 2. Các chức năng chính

- Thêm ghi chú mới.
- Chỉnh sửa ghi chú.
- Xóa ghi chú và xác nhận trước khi xóa.
- Tìm kiếm ghi chú theo tiêu đề và nội dung.
- Phân loại ghi chú.
- Đánh dấu ghi chú quan trọng.
- Vuốt sang trái để xóa ghi chú.
- Vuốt sang phải để đánh dấu quan trọng.
- Tự động lưu bản nháp khi đang soạn nội dung.
- Khôi phục bản nháp khi mở lại ứng dụng.
- Sao chép và dán nội dung bằng Clipboard.
- Lưu dữ liệu bằng AsyncStorage.

## 3. Các thư viện và API sử dụng

- `@react-native-async-storage/async-storage`: Lưu trữ dữ liệu.
- `expo-clipboard`: Sao chép và dán nội dung.
- `AppState`: Theo dõi trạng thái ứng dụng.
- `Keyboard`: Điều khiển bàn phím.
- `PanResponder`: Xử lý thao tác vuốt.
- `Alert`: Hiển thị hộp thoại xác nhận.

## 4. Các component trong ứng dụng

| Component | Chức năng |
|---|---|
| Header | Hiển thị tiêu đề ứng dụng |
| SearchBar | Tìm kiếm ghi chú |
| CategoryFilter | Lọc ghi chú theo danh mục |
| NoteCard | Hiển thị thông tin ghi chú |
| EmptyState | Hiển thị khi chưa có ghi chú |
| HomeScreen | Màn hình danh sách ghi chú |
| EditNoteScreen | Màn hình thêm và chỉnh sửa ghi chú |

## 5. Thay đổi giao diện và mã nguồn

### 5.1. Giao diện tổng thể
- Sử dụng tông màu trắng và đen.
- Thiết kế giao diện đơn giản, dễ sử dụng.
- Bố trí các thành phần rõ ràng.

### 5.2. Component Header
- Hiển thị tên ứng dụng OfflineNoteApp.
- Bố trí biểu tượng và tiêu đề.

![Component Header](images/01-header.png)

### 5.3. Component SearchBar
- Thêm ô tìm kiếm ghi chú.
- Tìm kiếm theo tiêu đề và nội dung.

![Component SearchBar](images/02-searchbar.png)

### 5.4. Component CategoryFilter
- Hiển thị các danh mục ghi chú.
- Lọc ghi chú theo danh mục được chọn.

![Component CategoryFilter](images/03-category-filter.png)

### 5.5. Component NoteCard
- Hiển thị tiêu đề, nội dung và danh mục.
- Hỗ trợ đánh dấu quan trọng.
- Hỗ trợ thao tác vuốt trái và vuốt phải.

![Component NoteCard](images/04-note-card.png)

### 5.6. Component EditNoteScreen
- Nhập tiêu đề và nội dung ghi chú.
- Chọn danh mục.
- Sao chép và dán nội dung.
- Lưu ghi chú.

![Component EditNoteScreen](images/05-edit-note.png)

### 5.7. Component EmptyState
- Hiển thị thông báo khi danh sách chưa có ghi chú.

![Component EmptyState](images/06-empty-state.png)

## 6. Hình ảnh kết quả ứng dụng

**Hình 1:** Màn hình chính 

![Màn hình chính](images/07-home-screen.png)

**Hình 2:** Màn hình thêm ghi chú 

![Màn hình thêm ghi chú](images/08-add-note.png)

**Hình 3:** Màn hình chỉnh sửa ghi chú 

![Màn hình chỉnh sửa ghi chú](images/09-edit-note.png)

**Hình 4:** Chức năng tìm kiếm 

![Chức năng tìm kiếm](images/10-search-note.png)

**Hình 5:** Chức năng xác nhận xóa 

![Chức năng xác nhận xóa](images/11-delete-confirm.png)

**Hình 6:** Chức năng đánh dấu quan trọng 

![Chức năng đánh dấu quan trọng](images/12-important-note.png)

## 7. Kết luận

Ứng dụng OfflineNoteApp giúp người dùng quản lý ghi chú cá nhân một cách thuận tiện và dễ dàng.
