# BÀI TẬP 04 – XÂY DỰNG ỨNG DỤNG HỒ SƠ CÁ NHÂN

## 1. Link ứng dụng Expo

https://snack.expo.dev/@anhtien_105/profileapp

## 2. Các chức năng chính

- Nhập thông tin hồ sơ sinh viên.
- Kiểm tra thông tin trước khi lưu.
- Kiểm tra định dạng email.
- Lựa chọn nhiều sở thích cùng lúc.
- Lưu thông tin bằng AsyncStorage.
- Tự động đọc và hiển thị hồ sơ khi mở lại ứng dụng.
- Cập nhật thông tin sinh viên.
- Xóa hồ sơ và xác nhận trước khi xóa.
- Hiển thị thông báo cho người dùng.

## 3. Các thư viện và API sử dụng

- `react-native`: Xây dựng giao diện ứng dụng.
- `@react-native-async-storage/async-storage`: Lưu trữ dữ liệu hồ sơ sinh viên.
- `useState`: Quản lý trạng thái dữ liệu.
- `useEffect`: Tự động đọc dữ liệu khi mở ứng dụng.
- `TextInput`: Nhập thông tin sinh viên.
- `TouchableOpacity`: Xử lý thao tác nhấn.
- `Modal`: Hiển thị hộp thoại xác nhận và thông báo.
- `Alert`: Hiển thị thông báo và cảnh báo.

## 4. Các Component trong ứng dụng

| Component | Chức năng |
|---|---|
| InputField | Tạo các ô nhập thông tin sinh viên |
| ConfirmModal | Hiển thị hộp thoại xác nhận xóa |
| InterestSelector | Hiển thị và lựa chọn sở thích |
| NotificationModal | Hiển thị thông báo cho người dùng |
| ProfileCard | Hiển thị thông tin hồ sơ đã lưu |

## 5. Thay đổi giao diện và mã nguồn

### 5.1. Giao diện tổng thể

- Sử dụng tông màu hồng pastel và trắng.
- Thiết kế giao diện đơn giản, nhẹ nhàng.
- Các thành phần được bo góc và bố trí rõ ràng.
- Sử dụng màu sắc thống nhất giữa các Component.

### 5.2. Component InputField

- Tạo các ô nhập thông tin sinh viên.
- Sử dụng TextInput để nhập dữ liệu.
- Có thể tái sử dụng cho mã sinh viên, họ tên, lớp và email.
- Thiết kế ô nhập có nền sáng, viền hồng nhạt.

**Code sử dụng:**

```jsx
<InputField
  label="Họ và tên *"
  value={hoTen}
  onChangeText={setHoTen}
  placeholder="Nhập họ và tên"
/>
```

![Component InputField](images/02-nhap-thong-tin.jpg)

### 5.3. Component InterestSelector

- Hiển thị danh sách 9 sở thích.
- Cho phép lựa chọn nhiều sở thích cùng lúc.
- Thay đổi màu nền khi sở thích được chọn.
- Cập nhật danh sách sở thích thông qua onChange.

**Code sử dụng:**

```jsx
<InterestSelector
  selected={soThich}
  onChange={setSoThich}
/>
```

![Component InterestSelector](images/03-chon-so-thich.jpg)

### 5.4. Component ProfileCard

- Hiển thị thông tin hồ sơ sinh viên đã lưu.
- Trình bày mã sinh viên, họ tên, lớp, email và sở thích.
- Thiết kế dạng thẻ màu trắng, bo góc.

**Code sử dụng:**

```jsx
<ProfileCard
  sinhVien={{ maSV, hoTen, lop, email, soThich }}
/>
```

![Component ProfileCard](images/04-ho-so-da-luu.jpg)

### 5.5. Component ConfirmModal

- Hiển thị hộp thoại xác nhận trước khi xóa hồ sơ.
- Sử dụng Modal của React Native.
- Có hai nút Hủy và Xóa.
- Giúp người dùng xác nhận thao tác trước khi xóa dữ liệu.

**Code sử dụng:**

```jsx
<ConfirmModal
  visible={hienXacNhan}
  onCancel={() => setHienXacNhan(false)}
  onConfirm={xacNhanXoa}
/>
```

![Component ConfirmModal](images/05-xac-nhan-xoa.jpg)

### 5.6. Component NotificationModal

- Hiển thị hộp thoại thông báo.
- Có biểu tượng dấu tích.
- Hiển thị nội dung thông báo.
- Có nút Đóng để tắt hộp thoại.
- Thiết kế đồng bộ với giao diện pastel hồng.

**Code sử dụng:**

```jsx
<NotificationModal
  visible={hienThongBao}
  message={thongBao}
  onClose={() => setHienThongBao(false)}
/>
```

![Component NotificationModal](images/06-notification-modal.jpg)

## 6. Hình ảnh kết quả ứng dụng

**Hình 1: Giao diện chính**

![Giao diện chính](images/01-giao-dien-chinh.jpg)

**Hình 2: Giao diện nhập thông tin sinh viên**

![Nhập thông tin](images/02-nhap-thong-tin.jpg)

**Hình 3: Giao diện lựa chọn sở thích**

![Chọn sở thích](images/03-chon-so-thich.jpg)

**Hình 4: Giao diện hồ sơ đã lưu**

![Hồ sơ đã lưu](images/04-ho-so-da-luu.jpg)

**Hình 5: Hộp thoại xác nhận xóa**

![Xác nhận xóa](images/05-xac-nhan-xoa.jpg)

**Hình 6: Hộp thoại thông báo**

![Thông báo](images/06-notification-modal.jpg)

## 7. Kết luận

Ứng dụng hỗ trợ người dùng quản lý thông tin hồ sơ sinh viên, lựa chọn sở thích, lưu trữ dữ liệu bằng AsyncStorage và cập nhật hoặc xóa hồ sơ.

Các Component được tách riêng giúp mã nguồn rõ ràng, dễ quản lý và có thể tái sử dụng. Giao diện được thiết kế theo phong cách pastel hồng đơn giản, thân thiện và dễ sử dụng.
