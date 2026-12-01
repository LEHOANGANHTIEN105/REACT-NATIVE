# BÀI TẬP 03. ỨNG DỤNG NHẬN DIỆN KÍCH THƯỚC MÀN HÌNH

## 1. Link ứng dụng Expo

https://snack.expo.dev/@anhtien_105/screenapp

## 2. Cấu trúc thư mục

```text
ScreenApp/
│
├── App.js
│
└── components/
    └── ProductCard.js
```

## 3. Các chức năng của ứng dụng

- Hiển thị chiều rộng vùng hiển thị.
- Hiển thị chiều cao vùng hiển thị.
- Xác định giao diện đang ở chế độ ngang hoặc dọc.
- Thiết kế danh sách gồm 6 thẻ sản phẩm mỹ phẩm.
- Hiển thị 1 cột khi vùng hiển thị hẹp.
- Hiển thị 2 hoặc 3 cột khi vùng hiển thị rộng.
- Tự động cập nhật giao diện khi kích thước cửa sổ thay đổi.
- Hiển thị hình ảnh, tên và giá của từng sản phẩm.
- Tách mỗi thẻ sản phẩm thành một Component riêng.

## 4. Các Component sử dụng

### 4.1. App

**File:** `App.js`

- Là Component chính của ứng dụng.
- Quản lý danh sách 6 sản phẩm mỹ phẩm.
- Sử dụng `useWindowDimensions()` để lấy kích thước vùng hiển thị.
- Xác định hướng màn hình ngang hoặc dọc.
- Tính toán số cột hiển thị dựa trên chiều rộng màn hình.
- Sử dụng `FlatList` để hiển thị danh sách sản phẩm.
- Gọi Component `SanPham` để hiển thị từng sản phẩm.

### 4.2. ProductCard

**File:** `components/ProductCard.js`

- Là Component hiển thị thẻ sản phẩm.
- Nhận dữ liệu sản phẩm thông qua `props`.
- Hiển thị hình ảnh sản phẩm bằng `Image`.
- Hiển thị tên sản phẩm bằng `Text`.
- Hiển thị giá sản phẩm bằng `Text`.
- Sử dụng `StyleSheet` để thiết kế giao diện riêng.

## 5. Các đoạn code chính

### 5.1. Import thư viện

Sử dụng các thư viện React Native và import Component ProductCard.

```javascript
import React from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  useWindowDimensions
} from 'react-native';

import ProductCard from './components/ProductCard';
```

### 5.2. Lấy kích thước vùng hiển thị

Sử dụng `useWindowDimensions()` để lấy chiều rộng và chiều cao. Khi kích thước cửa sổ thay đổi, giao diện sẽ tự động cập nhật.

```javascript
const { width, height } = useWindowDimensions();
```

### 5.3. Xác định hướng màn hình

So sánh chiều rộng và chiều cao để xác định chế độ ngang hoặc dọc.

```javascript
const huong = width > height ? 'Ngang' : 'Dọc';
```

### 5.4. Xác định số cột hiển thị

- Màn hình hẹp: 1 cột.
- Màn hình rộng từ 600 dp: 2 cột.
- Màn hình rộng từ 900 dp: 3 cột.

```javascript
let soCot = 1;

if (width >= 600) {
  soCot = 2;
}

if (width >= 900) {
  soCot = 3;
}
```

### 5.5. Khai báo danh sách sản phẩm

Sử dụng mảng `danhSach` để lưu thông tin 6 sản phẩm mỹ phẩm, bao gồm mã sản phẩm, tên, giá và hình ảnh.

```javascript
const danhSach = [
  {
    id: '1',
    name: 'HADA LABO Sữa Rửa Mặt Ngừa Mụn Da Nhạy Cảm 80g',
    price: '120.000đ',
    image: 'https://product.hstatic.net/200000673127/product/hadalabo-sua-rua-mat-ngua-mun-myphamngan-1_9e9c917fc01745df925fa1151a13398e.jpg'
  },
  {
    id: '2',
    name: 'Kem Dưỡng Ẩm Phục Hồi MooGoo',
    price: '180.000đ',
    image: 'https://cdn.hstatic.net/products/200000730595/moogoo_skinmilk_01_7f489642b13c41d493f944ec591775a2.jpg'
  },
  {
    id: '3',
    name: 'Son Kem Lì Merzy The First Velvet Tint',
    price: '195.000đ',
    image: 'https://product.hstatic.net/200000960342/product/c95b10f274414420bfa6438edbf5cad4_ef04adee7a8b484593efd16bc2d44133_master.jpg'
  },
  {
    id: '4',
    name: 'Nước cân bằng da Caryophy 300ml',
    price: '500.000đ',
    image: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mlyp7kpg1amb05.webp'
  },
  {
    id: '5',
    name: 'Kem Chống Nắng Dermablock SPF50+',
    price: '209.000đ',
    image: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mmzoar9yvvnl42.webp'
  },
  {
    id: '6',
    name: 'Má Hồng Kem JUDYDOLL Blush Lotion',
    price: '371.000đ',
    image: 'https://down-vn.img.susercontent.com/file/cn-11134207-820l4-mg7pgfty1jpk7b.webp'
  }
];
```

### 5.6. Hiển thị danh sách sản phẩm

Sử dụng `FlatList` kết hợp với `numColumns` để thay đổi số cột theo kích thước màn hình.

```javascript
<FlatList
  key={soCot}
  data={danhSach}
  numColumns={soCot}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <View style={{ width: `${100 / soCot}%`, padding: 7 }}>
      <SanPham item={item} />
    </View>
  )}
  contentContainerStyle={styles.list}
/>
```

### 5.7. Tạo Component ProductCard

Sử dụng `props` để nhận thông tin sản phẩm từ Component chính. Component hiển thị hình ảnh, tên và giá sản phẩm.

```javascript
export default function SanPham({ item }) {
  return (
    <View style={styles.card}>
      <View style={styles.imageBox}>
        <Image
          source={{ uri: item.image }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>{item.price}</Text>
    </View>
  );
}
```

### 5.8. Thiết kế giao diện

Sử dụng `StyleSheet.create()` để thiết kế giao diện theo tone màu Peach – Cam đào.

```javascript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF4EC',
  },

  header: {
    backgroundColor: '#F2A47E',
    paddingTop: 45,
    paddingBottom: 24,
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 11,
    borderRadius: 17,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F8DDCE',
  },

  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D97955',
    marginTop: 7,
    textAlign: 'center',
  },
});
```

## 6. Hình ảnh giao diện và các Component

### 6.1. Giao diện chính

![Giao diện chính](images/01_GiaoDienChinh.jpg)

### 6.2. Thông tin vùng hiển thị

![Thông tin màn hình](images/02_ThongTinManHinh.png)

### 6.3. Danh sách 6 sản phẩm

![Danh sách sản phẩm](images/03_DanhSachSanPham.png)

### 6.4. Component ProductCard

![Component ProductCard](images/04_Component_ProductCard.png)

## 7. Hình ảnh giao diện Responsive

### 7.1. Giao diện 1 cột

![Giao diện 1 cột](images/05_GiaoDien_1Cot.png)

### 7.2. Giao diện 2 cột

![Giao diện 2 cột](images/06_GiaoDien_2Cot.png)

### 7.3. Giao diện 3 cột

![Giao diện 3 cột](images/07_GiaoDien_3Cot.png)
