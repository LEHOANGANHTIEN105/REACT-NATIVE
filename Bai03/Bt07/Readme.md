# BÀI TẬP 07 - XÂY DỰNG ỨNG DỤNG NHẬT KÝ HÀNH TRÌNH GPS

## 1. Link ứng dụng Expo

https://snack.expo.dev/@anhtien_105/gpsapp

## 2. Các chức năng chính

- Yêu cầu quyền truy cập vị trí thiết bị.
- Hiển thị vĩ độ, kinh độ hiện tại.
- Hiển thị độ chính xác và thời gian ghi nhận vị trí.
- Cho phép bắt đầu và kết thúc hành trình.
- Theo dõi sự thay đổi vị trí khi ứng dụng đang hoạt động.
- Tính tổng quãng đường di chuyển.
- Lưu lịch sử hành trình trên thiết bị.
- Xem lại lịch sử các hành trình.
- Sao chép thông tin hành trình.
- Xóa lịch sử hành trình.
- Xử lý trường hợp người dùng chưa cấp quyền vị trí.

## 3. Các thư viện sử dụng

- `expo-location`: Truy cập và theo dõi vị trí GPS.
- `@react-native-async-storage/async-storage`: Lưu lịch sử hành trình.
- `expo-clipboard`: Sao chép thông tin hành trình.
- `@expo/vector-icons`: Hiển thị biểu tượng.
- `react-native`: Xây dựng giao diện ứng dụng.

## 4. Các Component và sự thay đổi giao diện

### 4.1. Header

- Hiển thị tên ứng dụng GPSApp.
- Hiển thị trạng thái hành trình.
- Thiết kế giao diện đơn giản, dễ sử dụng.

### 4.2. LocationCard

- Hiển thị vĩ độ và kinh độ.
- Hiển thị độ chính xác GPS.
- Hiển thị thời gian cập nhật vị trí.

### 4.3. StatisticCard

- Hiển thị tổng quãng đường di chuyển.
- Cập nhật số liệu trong quá trình theo dõi.

### 4.4. JourneyCard

- Hiển thị trạng thái hành trình.
- Cho phép bắt đầu và kết thúc hành trình.
- Hiển thị thông tin theo dõi.

### 4.5. HistoryItem

- Hiển thị thông tin các hành trình đã lưu.
- Cho phép sao chép thông tin.
- Cho phép xóa hành trình.

### 4.6. Màn hình cấp quyền vị trí

- Yêu cầu người dùng cấp quyền truy cập vị trí khi mở ứng dụng.
- Thông báo khi người dùng chưa cấp quyền.
- Hỗ trợ mở cài đặt thiết bị.

## 5. Các đoạn code quan trọng

### 5.1. Yêu cầu quyền truy cập vị trí

```javascript
const permission =
  await Location.requestForegroundPermissionsAsync();

if (permission.status !== 'granted') {
  Alert.alert(
    'Chưa cấp quyền vị trí',
    'Ứng dụng cần quyền truy cập vị trí để theo dõi hành trình.'
  );
  return;
}
```

### 5.2. Lấy vị trí hiện tại

```javascript
const current =
  await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });
```

### 5.3. Theo dõi vị trí liên tục

```javascript
const subscription =
  await Location.watchPositionAsync(
    {
      accuracy: Location.Accuracy.High,
      timeInterval: 3000,
      distanceInterval: 5,
    },
    updateLocation
  );
```

### 5.4. Tính quãng đường di chuyển

```javascript
const moved = calculateDistance(
  previous.latitude,
  previous.longitude,
  newLocation.latitude,
  newLocation.longitude
);

if (moved >= 0.005) {
  distanceRef.current += moved;
  setDistance(distanceRef.current);
}
```

### 5.5. Lưu lịch sử hành trình

```javascript
const newHistory = [
  journey,
  ...historyRef.current,
];

const success = await saveHistory(newHistory);
```

## 6. Hình ảnh giao diện ứng dụng

Các hình ảnh minh họa được lưu trong thư mục `images`.

- Giao diện trang chủ.

![Component Header](images/01-home.png)

- Thông tin vị trí GPS.

![Component LocationCard](images/02-location.png)

- Giao diện theo dõi hành trình.

![Component StatisticCard](images/03-journey.jpg)

- Giao diện lịch sử hành trình.

![Component HistoryItem](images/04-history.jpg)

- Thông báo yêu cầu cấp quyền vị trí.

![Màn hình cấp quyền vị trí](images/05-permission.jpg)


## 7. Kết luận

Ứng dụng GPSApp được xây dựng bằng React Native và Expo, giúp người dùng theo dõi vị trí, tính quãng đường di chuyển và lưu lại lịch sử hành trình trên thiết bị.
