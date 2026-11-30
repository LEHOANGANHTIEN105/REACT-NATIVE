# BÀI TẬP 09. ỨNG DỤNG FLASHCARD HỌC TỪ VỰNG

## 1. Mục tiêu
Vận dụng Animated API để xây dựng trải nghiệm học tập có tương tác.

## 2. Link ứng dụng Expo
https://snack.expo.dev/@anhtien_105/flashcardapp

## 3. Các chức năng chính

- Hiển thị danh sách các bộ từ vựng.
- Chọn bộ từ vựng muốn học.
- Hiển thị từ tiếng Anh và nghĩa tiếng Việt.
- Lật thẻ Flashcard để xem nghĩa và câu ví dụ.
- Chuyển sang từ vựng trước và tiếp theo.
- Hiển thị thanh tiến độ học tập.
- Đánh dấu từ vựng đã nhớ hoặc cần ôn tập.
- Tính điểm XP khi ghi nhớ từ vựng.
- Hiển thị kết quả sau khi hoàn thành bài học.
- Hiệu ứng pháo giấy chúc mừng khi hoàn thành.

## 4. Các component sử dụng

| Component | Chức năng |
|---|---|
| DeckCard | Hiển thị bộ từ vựng |
| Flashcard | Hiển thị và lật thẻ từ vựng |
| ProgressBar | Hiển thị tiến độ học tập |
| StudyControls | Các nút điều khiển quá trình học |
| ResultSummary | Hiển thị kết quả học tập và hiệu ứng pháo giấy |

## 5. Cấu trúc dự án

```text
Bt09/
├── App.js
├── components/
│   ├── DeckCard.js
│   ├── Flashcard.js
│   ├── ProgressBar.js
│   ├── StudyControls.js
│   └── ResultSummary.js
```

## 6. Các dòng code quan trọng

### 6.1. Hiển thị danh sách bộ từ vựng

File: `components/DeckCard.js`

Sử dụng View, Text và TouchableOpacity để hiển thị thông tin bộ từ vựng. Người dùng có thể chọn bộ từ muốn học.

### 6.2. Hiển thị và lật thẻ Flashcard

File: `components/Flashcard.js`

Sử dụng Animated API để tạo hiệu ứng lật thẻ. Mặt trước hiển thị từ tiếng Anh, mặt sau hiển thị nghĩa tiếng Việt và câu ví dụ.

### 6.3. Hiển thị tiến độ học tập

File: `components/ProgressBar.js`

Sử dụng View để tạo thanh tiến độ, cập nhật theo số lượng từ vựng đã học.

### 6.4. Điều khiển quá trình học

File: `components/StudyControls.js`

Sử dụng TouchableOpacity để tạo các nút điều khiển:
- Từ trước.
- Từ tiếp theo.
- Đã nhớ.
- Cần ôn tập.

### 6.5. Hiển thị kết quả học tập

File: `components/ResultSummary.js`

Hiển thị tổng số từ vựng, số từ đã nhớ, số từ cần ôn tập và kết quả hoàn thành bài học.

Sử dụng Animated API để tạo hiệu ứng pháo giấy nhiều màu khi người dùng hoàn thành bài học.

### 6.6. Quản lý giao diện và trạng thái ứng dụng

File: `App.js`

Sử dụng React Hooks như useState để quản lý màn hình hiện tại, bộ từ vựng được chọn, vị trí thẻ, kết quả học tập và điểm XP.

Các component được kết hợp để xây dựng ứng dụng FlashCardApp hoàn chỉnh.

## 7. Hình ảnh giao diện ứng dụng

### 7.1. Màn hình Trang chủ

![Trang chủ FlashCardApp](imagesbt09/01_HomeScreen.png)

### 7.2. Màn hình Flashcard mặt trước

![Flashcard mặt trước](imagesbt09/02_FlashcardFront.png)

### 7.3. Màn hình Flashcard mặt sau

![Flashcard mặt sau](imagesbt09/03_FlashcardBack.png)

### 7.4. Màn hình Thanh tiến độ

![Thanh tiến độ học tập](imagesbt09/04_ProgressBar.png)

### 7.5. Màn hình Điều khiển học tập

![Các nút điều khiển](imagesbt09/05_StudyControls.png)

### 7.6. Component Bộ từ vựng

![Danh sách bộ từ vựng](imagesbt09/06_DeckCard.png)

### 7.7. Màn hình Tổng kết kết quả

![Kết quả học tập](imagesbt09/07_ResultSummary.png)

### 7.8. Hiệu ứng Pháo giấy

![Hiệu ứng pháo giấy khi hoàn thành](imagesbt09/08_Confetti.png)
