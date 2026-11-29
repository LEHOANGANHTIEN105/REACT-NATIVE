# BÀI TẬP 8. ỨNG DỤNG KHÁM PHÁ ĐỊA ĐIỂM DU LỊCH

## 1. Link ứng dụng Expo

https://snack.expo.dev/@anhtien_105/travellingapp

## 2. Mục tiêu

Tổ chức ứng dụng có nhiều khu vực chức năng và kết hợp các kiểu điều hướng.

## 3. Các chức năng chính

- Trang chủ hiển thị banner du lịch nổi bật.
- Hiển thị danh sách ít nhất 6 địa điểm du lịch.
- Tìm kiếm địa điểm du lịch.
- Phân loại địa điểm theo danh mục.
- Xem thông tin chi tiết địa điểm.
- Thêm và xóa địa điểm yêu thích.
- Hiển thị thông tin cá nhân.
- Màn hình giới thiệu ứng dụng.
- Màn hình cài đặt.
- Màn hình liên hệ.

## 4. Các Component sử dụng

| STT | Component | Chức năng |
|---|---|---|
| 1 | TravelHeader | Hiển thị tiêu đề và menu |
| 2 | DestinationCard | Hiển thị thẻ địa điểm du lịch |
| 3 | CategoryList | Hiển thị danh mục du lịch |
| 4 | FavoriteCard | Hiển thị địa điểm yêu thích |
| 5 | ProfileInfo | Hiển thị thông tin cá nhân |

## 5. Kỹ thuật sử dụng

- Tab Navigation: Điều hướng giữa Trang chủ, Yêu thích và Cá nhân.
- Drawer Navigation: Điều hướng Giới thiệu, Cài đặt và Liên hệ.
- Stack Navigation: Điều hướng đến màn hình chi tiết địa điểm.
- FlatList: Hiển thị danh sách địa điểm.
- Flexbox: Thiết kế và sắp xếp giao diện.
- useState: Quản lý trạng thái và danh sách yêu thích.
- Context API: Chia sẻ dữ liệu yêu thích giữa các màn hình.
