# BÀI TẬP 10. ỨNG DỤNG GIỎ HÀNG MINI VỚI REDUX.

## 1. Mục tiêu

Xây dựng ứng dụng mua sắm nhiều màn hình, sử dụng Redux quản lý trạng thái chung.

## 2. Link ứng dụng

https://snack.expo.dev/@anhtien_105/shoppingapp

## 3. Các chức năng chính

- Hiển thị danh sách ít nhất 8 sản phẩm.
- Xem thông tin chi tiết sản phẩm.
- Thêm sản phẩm vào giỏ hàng.
- Tăng và giảm số lượng sản phẩm.
- Xóa sản phẩm khỏi giỏ hàng.
- Tự động tính tổng số lượng và tổng tiền.
- Hiển thị số lượng sản phẩm trên biểu tượng giỏ hàng.
- Quản lý giỏ hàng bằng Redux.
- Mô phỏng thanh toán và thông báo đặt hàng thành công.

## 4. Các component sử dụng

| Component | Chức năng |
|---|---|
| ProductCard | Hiển thị sản phẩm |
| ProductDetail | Hiển thị chi tiết sản phẩm |
| CartItem | Hiển thị sản phẩm trong giỏ hàng |
| CartBadge | Hiển thị số lượng sản phẩm |
| CartSummary | Tổng hợp số lượng và giá tiền |

## 5. Cấu trúc dự án

```text
ShoppingApp/
├── App.js
├── components/
│   ├── ProductCard.js
│   ├── ProductDetail.js
│   ├── CartItem.js
│   ├── CartBadge.js
│   └── CartSummary.js
├── screens/
│   ├── HomeScreen.js
│   ├── ProductDetailScreen.js
│   ├── CartScreen.js
│   └── CheckoutScreen.js
├── redux/
│   ├── store.js
│   └── cartSlice.js
└── data/
    └── products.js
```

## 6. Các dòng code quan trọng

### 6.1. Quản lý giỏ hàng bằng Redux

File: `redux/cartSlice.js`

Sử dụng Redux Toolkit để quản lý trạng thái giỏ hàng với các chức năng:
- addToCart
- increaseQuantity
- decreaseQuantity
- removeFromCart
- clearCart

### 6.2. Khởi tạo Redux Store

File: `redux/store.js`

Sử dụng configureStore để tạo Redux Store và quản lý trạng thái giỏ hàng trong toàn bộ ứng dụng.

### 6.3. Hiển thị danh sách sản phẩm

File: `screens/HomeScreen.js`

Sử dụng FlatList để hiển thị danh sách sản phẩm theo 2 cột.

### 6.4. Hiển thị chi tiết sản phẩm

File: `components/ProductDetail.js`

Sử dụng Image, Text và TouchableOpacity để hiển thị hình ảnh, tên, giá, mô tả và nút thêm vào giỏ hàng.

### 6.5. Tính tổng tiền giỏ hàng

File: `components/CartSummary.js`

Sử dụng reduce() để tính tổng số lượng sản phẩm và tổng giá trị đơn hàng.

## 7. Hình ảnh giao diện ứng dụng

### 7.1. Màn hình Trang chủ

![Trang chủ Cozy Home](imagesbt10/01-home.png)

### 7.2. Màn hình Chi tiết sản phẩm

![Chi tiết sản phẩm](imagesbt10/02-product-detail.png)

### 7.3. Màn hình Thêm sản phẩm vào giỏ hàng

![Giỏ hàng](imagesbt10/03-add-to-cart.png)

### 7.4. Màn hình Tăng giảm số lượng

![Tăng giảm số lượng](imagesbt10/04-quantity.png)

### 7.5. Màn hình Xóa sản phẩm

![Xóa sản phẩm](imagesbt10/05-remove-item.png)

### 7.6. Màn hình Tổng số lượng và tổng tiền

![Tổng số lượng và tổng tiền](imagesbt10/06-cart-total.png)

### 7.7. Màn hình Thanh toán

![Thanh toán](imagesbt10/07-checkout.png)

### 7.7. Màn hình Đặt hàng thành công

![Đặt hàng thành công](imagesbt10/08-order-success.png)
