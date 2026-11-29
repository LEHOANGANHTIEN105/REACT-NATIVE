# BÀI TẬP 5. THIẾT KỂ GIAO DIỆN CÓ HIỆU ỨNG ĐỘNG.

Link ứng dụng từ Expo: https://snack.expo.dev/@anhtien_105/animateapp

## 1.Link ứng dụng Expo:

https://snack.expo.dev/@anhtien_105/animateapp

## 3. Cấu trúc các component

- **App:** Component chính, quản lý trạng thái và kết nối các component.
- **ProgressCard:** Hiển thị mục tiêu tập luyện và thanh tiến độ.
- **ProgressCard:** Nút bắt đầu tập luyện.
- **AnimatedMessage:** Hiển thị thông báo động viên, chúc mừng và hiệu ứng hoạt hình.

## 4. Các chức năng và hiệu ứng

### 4.1. Theo dõi tiến độ

Mỗi lần nhấn nút Bắt đầu tập luyện, tiến độ tăng thêm 20%.

```javascript
const newProgress = Math.min(progress + 20, 100);
setProgress(newProgress);

if (newProgress === 100) {
  setCompleted(true);
}
```

### 4.2. Hiệu ứng thông báo

Sử dụng `Animated.spring()` để tạo hiệu ứng phóng to cho thông báo.

```javascript
Animated.spring(scale, {
  toValue: 1,
  friction: 4,
  tension: 100,
  useNativeDriver: true,
}).start();
```

### 4.3. Hiệu ứng chúc mừng

Khi hoàn thành mục tiêu:

- Cúp chiến thắng 🏆 xuất hiện.
- Pháo hoa giấy nhiều màu bắn ra và xoay.
- Thông báo chúc mừng xuất hiện với hiệu ứng phóng to.
