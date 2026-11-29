# BÀI TẬP 3. THIẾT KẾ DANH SÁCH SẢN PHẨM CÓ THỂ TÁI SỬ DỤNG.

## 1. Link ứng dụng Expo

https://snack.expo.dev/@anhtien_105/productapp

## 2. Các thành phần trong ứng dụng

### App.js
- Thành phần chính của ứng dụng.
- Gọi component Home để hiển thị giao diện.

### Home.js
- Hiển thị tên cửa hàng BOOK HOUSE.
- Hiển thị banner giới thiệu.
- Sử dụng FlatList để hiển thị danh sách 6 cuốn sách.
- Truyền dữ liệu sản phẩm vào ProductCard thông qua props.

### ProductCard.js
- Nhận thông tin sách thông qua props.
- Hiển thị hình ảnh bìa sách.
- Hiển thị tên sách, mô tả và giá bán.
