# BÀI TẬP 7. ỨNG DỤNG ĐẶT LỊCH DỊCH VỤ.

# 1. Mục tiêu

Xây dựng ứng dụng nhiều màn hình, cho phép người dùng chọn dịch vụ và đặt lịch giả lập.

## 2. Link ứng dụng Expo

https://snack.expo.dev/@anhtien_105/bookingapp

## 3. Các chức năng của ứng dụng

- Hiển thị danh sách sân bóng.
- Xem thông tin chi tiết từng sân.
- Chọn ngày đặt sân.
- Chọn khung giờ đặt sân.
- Nhập thông tin người đặt.
- Xác nhận lịch đặt sân.
- Hiển thị màn hình đặt sân thành công.
- Cho phép quay lại chỉnh sửa lịch đặt.

## 4. Các component trong ứng dụng

| Component | Chức năng |
|---|---|
| HomeScreen | Hiển thị trang chủ và danh sách sân |
| ServiceCard | Hiển thị thông tin từng sân bóng |
| ServiceDetailScreen | Hiển thị chi tiết sân bóng |
| DateSelector | Chọn ngày đặt sân |
| TimeSlot | Chọn khung giờ |
| BookingSummary | Tóm tắt thông tin đặt sân |
| BookingScreen | Nhập thông tin và xác nhận đặt sân |
| ConfirmationScreen | Hiển thị kết quả đặt sân thành công |

## 5. Các kỹ thuật sử dụng

- React Native Components: View, Text, Image, ScrollView.
- StyleSheet để thiết kế giao diện.
- Pressable để xử lý sự kiện nhấn.
- TextInput để nhập thông tin.
- useState để quản lý trạng thái.
- Stack Navigation để chuyển đổi màn hình.
- Route Params để truyền dữ liệu giữa các màn hình.
