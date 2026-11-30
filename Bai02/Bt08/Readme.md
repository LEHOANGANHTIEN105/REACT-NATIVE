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

## 4. Các component sử dụng

| **Component** | **Chức năng** |
|---|---|
| TravelHeader | Hiển thị tiêu đề ứng dụng, logo và nút mở menu |
| DestinationCard | Hiển thị hình ảnh và thông tin địa điểm du lịch |
| CategoryList | Hiển thị danh mục địa điểm du lịch |
| FavoriteCard | Hiển thị địa điểm trong danh sách yêu thích |
| ProfileInfo | Hiển thị thông tin cá nhân người dùng |

## 5. Kỹ thuật sử dụng

- Tab Navigation: Điều hướng giữa Trang chủ, Yêu thích và Cá nhân.
- Drawer Navigation: Điều hướng Giới thiệu, Cài đặt và Liên hệ.
- Stack Navigation: Điều hướng đến màn hình chi tiết địa điểm.
- FlatList: Hiển thị danh sách địa điểm.
- Flexbox: Thiết kế và sắp xếp giao diện.
- useState: Quản lý trạng thái và danh sách yêu thích.
- Context API: Chia sẻ dữ liệu yêu thích giữa các màn hình.

## 5. Cấu trúc dự án

```text
TravellingApp/
├── App.js
├── package.json
├── components/
│   ├── TravelHeader.js
│   ├── DestinationCard.js
│   ├── CategoryList.js
│   ├── FavoriteCard.js
│   └── ProfileInfo.js
├── data/
│   └── destinations.js
├── navigation/
│   ├── StackNavigator.js
│   ├── DrawerNavigator.js
│   └── TabNavigator.js
├── screens/
│   ├── HomeScreen.js
│   ├── FavoriteScreen.js
│   ├── ProfileScreen.js
│   ├── DetailScreen.js
│   ├── AboutScreen.js
│   ├── SettingsScreen.js
│   └── ContactScreen.js
```

## 6. Các dòng code quan trọng

### 6.1. Quản lý danh sách yêu thích

File: `context/FavoriteContext.js`

Sử dụng Context API để quản lý trạng thái danh sách yêu thích và chia sẻ dữ liệu giữa các màn hình.

Các chức năng:
- Thêm địa điểm vào danh sách yêu thích.
- Xóa địa điểm khỏi danh sách yêu thích.
- Kiểm tra địa điểm đã được yêu thích hay chưa.
- Cập nhật danh sách yêu thích trên toàn ứng dụng.

### 6.2. Khởi tạo hệ thống điều hướng

File: `navigation/RootNavigator.js`

Sử dụng NavigationContainer để quản lý hệ thống điều hướng chính của ứng dụng.

Kết hợp:
- Stack Navigation.
- Drawer Navigation.
- Tab Navigation.

### 6.3. Hiển thị danh sách địa điểm

File: `screens/HomeScreen.js`

Sử dụng FlatList để hiển thị danh sách địa điểm du lịch.

Các chức năng:
- Hiển thị danh sách địa điểm.
- Tìm kiếm địa điểm.
- Lọc địa điểm theo danh mục.
- Nhấn vào địa điểm để xem chi tiết.

### 6.4. Hiển thị thông tin chi tiết địa điểm

File: `screens/DetailScreen.js`

Sử dụng Image, Text và TouchableOpacity để hiển thị:
- Hình ảnh địa điểm.
- Tên địa điểm.
- Vị trí.
- Mô tả du lịch.
- Thông tin chi tiết.
- Nút thêm hoặc xóa địa điểm yêu thích.

### 6.5. Điều hướng bằng Tab Navigation

File: `navigation/TabNavigator.js`

Sử dụng createBottomTabNavigator để tạo thanh điều hướng phía dưới gồm 3 màn hình:

- Trang chủ.
- Yêu thích.
- Cá nhân.

### 6.6. Điều hướng bằng Drawer Navigation

File: `navigation/DrawerNavigator.js`

Sử dụng createDrawerNavigator để tạo menu điều hướng bên cạnh gồm:

- Trang chủ.
- Giới thiệu.
- Cài đặt.
- Liên hệ.

### 6.7. Điều hướng bằng Stack Navigation

File: `navigation/StackNavigator.js`

Sử dụng createNativeStackNavigator để chuyển từ màn hình chính đến màn hình chi tiết địa điểm và quay lại màn hình trước đó.

### 6.8. Hiển thị thông tin cá nhân

File: `components/ProfileInfo.js`

Sử dụng Image và Text để hiển thị ảnh đại diện, tên người dùng, email và các thông tin cá nhân.

## 7. Hình ảnh giao diện ứng dụng

### 7.1. Màn hình Trang chủ

![Trang chủ TravellingApp](imagesbt08/01_HomeScreen.png)

### 7.2. Component TravelHeader

![TravelHeader](imagesbt08/02_TravelHeader.png)

### 7.3. Component DestinationCard

![DestinationCard](imagesbt08/03_DestinationCard.png)

### 7.4. Component CategoryList

![CategoryList](imagesbt08/04_CategoryList.png)

### 7.5. Màn hình Danh sách yêu thích

![FavoriteScreen](imagesbt08/05_FavoriteScreen.png)

### 7.6. Màn hình Thông tin cá nhân

![ProfileScreen](imagesbt08/06_ProfileScreen.png)

### 7.7. Màn hình Chi tiết địa điểm

![DetailScreen](imagesbt08/07_DetailScreen.png)

### 7.8. Màn hình Drawer Navigation

![DrawerNavigation](imagesbt08/08_DrawerNavigation.png)

### 7.9. Các màn hình phụ

![OtherScreens](imagesbt08/09_OtherScreens.jpg)
