# BÀI TẬP 05 – ỨNG DỤNG THEO DÕI TRẠNG THÁI THIẾT BỊ

## 1. Link ứng dụng Expo

https://snack.expo.dev/@anhtien_105/devicestateapp

## 2. Các chức năng chính

- Hiển thị trạng thái hoạt động hiện tại của ứng dụng.
- Theo dõi trạng thái Foreground, Background và Inactive.
- Hiển thị trạng thái kết nối mạng.
- Hiển thị loại kết nối mạng như Wi-Fi, Cellular, Ethernet.
- Sử dụng màu xanh khi có kết nối mạng.
- Sử dụng màu đỏ khi mất kết nối mạng.
- Ghi nhận thời điểm ứng dụng chuyển sang Background và quay lại Foreground.
- Hiển thị lịch sử năm sự kiện gần nhất.
- Tự động cập nhật thông tin khi trạng thái ứng dụng hoặc mạng thay đổi.
- Hủy các listener khi Component bị unmount.

## 3. Các thư viện và API sử dụng

- `react-native`: Xây dựng giao diện ứng dụng.
- `expo-network`: Theo dõi trạng thái kết nối mạng.
- `@expo/vector-icons`: Hiển thị các biểu tượng trong ứng dụng.
- `useState`: Quản lý trạng thái ứng dụng, mạng và lịch sử sự kiện.
- `useEffect`: Theo dõi thay đổi và quản lý vòng đời Component.
- `useCallback`: Tối ưu hàm ghi nhận sự kiện.
- `AppState`: Theo dõi trạng thái Foreground và Background.
- `ScrollView`: Hiển thị nội dung có thể cuộn.
- `FlatList`: Hiển thị danh sách lịch sử hoạt động.
- `StyleSheet`: Thiết kế và quản lý giao diện.
- `SafeAreaView`: Đảm bảo nội dung hiển thị trong vùng an toàn.

## 4. Các Component trong ứng dụng

| Component | Chức năng |
|---|---|
| Header | Hiển thị tên ứng dụng và biểu tượng |
| AppStatusCard | Hiển thị trạng thái hoạt động của ứng dụng |
| NetworkStatusCard | Hiển thị trạng thái và loại kết nối mạng |
| ActivityHistory | Hiển thị lịch sử năm sự kiện gần nhất |
| useAppMonitor | Quản lý và theo dõi trạng thái ứng dụng, mạng |

## 5. Thay đổi giao diện và mã nguồn

### 5.1. Giao diện tổng thể

- Sử dụng tông màu trắng, đen và xám.
- Thiết kế giao diện đơn giản, hiện đại.
- Các thẻ thông tin được bo góc và bố trí rõ ràng.
- Sử dụng icon để minh họa trạng thái.
- Màu xanh thể hiện trạng thái có kết nối mạng.
- Màu đỏ thể hiện trạng thái mất kết nối mạng.
- Các Component sử dụng chung phong cách thiết kế.

### 5.2. Component Header

- Hiển thị tên ứng dụng Activity Monitor.
- Hiển thị mô tả theo dõi trạng thái thiết bị.
- Sử dụng biểu tượng Activity.
- Thiết kế tiêu đề màu đen trên nền xám nhạt.

**Code sử dụng:**

```jsx
<Header />
```

### 5.3. Component AppStatusCard

- Hiển thị trạng thái hoạt động hiện tại của ứng dụng.
- Nhận biết các trạng thái Foreground, Background và Inactive.
- Hiển thị nội dung tương ứng với từng trạng thái.
- Tự động thay đổi thông tin khi trạng thái ứng dụng thay đổi.

**Code sử dụng:**

```jsx
<AppStatusCard
  status={appStatus}
/>
```

### 5.4. Component NetworkStatusCard

- Hiển thị trạng thái kết nối mạng.
- Hiển thị loại kết nối như Wi-Fi, Cellular và Ethernet.
- Hiển thị khả năng truy cập Internet.
- Sử dụng màu xanh khi có kết nối mạng.
- Sử dụng màu đỏ khi mất kết nối mạng.
- Tự động cập nhật khi trạng thái mạng thay đổi.

**Code sử dụng:**

```jsx
<NetworkStatusCard
  network={network}
  isOnline={isOnline}
  connectionName={connectionName}
/>
```

### 5.5. Component ActivityHistory

- Hiển thị lịch sử hoạt động của ứng dụng.
- Ghi nhận thời điểm xảy ra sự kiện.
- Hiển thị tối đa 5 sự kiện gần nhất.
- Phân biệt các sự kiện bằng màu sắc và biểu tượng.
- Cập nhật lịch sử khi ứng dụng hoặc mạng thay đổi.

**Code sử dụng:**

```jsx
<ActivityHistory
  history={history}
/>
```

### 5.6. Custom Hook useAppMonitor

- Sử dụng AppState để theo dõi trạng thái ứng dụng.
- Sử dụng expo-network để theo dõi trạng thái kết nối mạng.
- Sử dụng useState để quản lý dữ liệu.
- Sử dụng useEffect để đăng ký các listener.
- Sử dụng useCallback để quản lý hàm ghi nhận sự kiện.
- Tự động cập nhật trạng thái khi có thay đổi.
- Hủy các listener bằng remove() khi Component bị unmount.
- Giới hạn lịch sử tối đa 5 sự kiện gần nhất.

**Code sử dụng:**

```jsx
const {
  appStatus,
  network,
  history,
  isOnline,
  connectionName,
} = useAppMonitor();
```

### 5.7. Component App.js

- Là màn hình chính của ứng dụng.
- Kết nối và hiển thị các Component.
- Gọi Custom Hook useAppMonitor để lấy dữ liệu.
- Truyền dữ liệu đến từng Component thông qua Props.
- Sử dụng ScrollView để hiển thị nội dung.

**Code sử dụng:**

```jsx
<Header />

<AppStatusCard
  status={appStatus}
/>

<NetworkStatusCard
  network={network}
  isOnline={isOnline}
  connectionName={connectionName}
/>

<ActivityHistory
  history={history}
/>
```

## 6. Hình ảnh kết quả ứng dụng

**Hình 1: Giao diện chính**

![Giao diện chính](images/01-home.png)

**Hình 2: Trạng thái hoạt động của ứng dụng**

![App Status](images/02-app-status.png)

**Hình 3: Trạng thái kết nối mạng**

![Network Status](images/03-network-status.png)

**Hình 4: Lịch sử năm sự kiện gần nhất**

![Activity History](images/04-activity-history.png)

**Hình 5: Giao diện khi mất kết nối mạng**

![Network Disconnected](images/05-network-disconnected.png)

**Hình 6: Lịch sử hoạt động sau khi cập nhật**

![Activity Update](images/06-activity-update.png)

## 7. Kết luận

Các Component được tách riêng giúp mã nguồn rõ ràng, dễ quản lý và có thể tái sử dụng. Giao diện được thiết kế theo phong cách trắng đen tối giản, hiện đại và dễ sử dụng.
