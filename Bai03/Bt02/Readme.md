# BÀI TẬP 02: ỨNG DỤNG SAO CHÉP VĂN BẢN

## 1. Link ứng dụng Expo

https://snack.expo.dev/@anhtien_105/clipboardapp

## 2. Cấu trúc thư mục

```text
Bt02/
│
├── App.js
│
├── components/
│   ├── Header.js
│   ├── InputSection.js
│   ├── ActionButton.js
│   ├── ResultSection.js
│   └── NotificationModal.js
```

## 3. Các chức năng của ứng dụng

- Nhập nội dung văn bản bằng TextInput.
- Sao chép nội dung vào Clipboard.
- Dán nội dung từ Clipboard.
- Xóa nội dung đã nhập và nội dung đã dán.
- Hiển thị số ký tự đang nhập.
- Tự động ẩn bàn phím sau khi sao chép.
- Kiểm tra trường hợp người dùng chưa nhập nội dung.
- Hiển thị thông báo sau mỗi thao tác.

## 4. Các component sử dụng

### 4.1. Header

- Hiển thị tiêu đề Clipboard App.
- Sử dụng Text để hiển thị tiêu đề.
- Màu chữ xanh dương.

**File:** `components/Header.js`

### 4.2. InputSection

- Hiển thị ô nhập văn bản.
- Cho phép người dùng nhập nội dung.
- Cập nhật nội dung thông qua onChangeText.
- Hiển thị số ký tự bằng thuộc tính length.

**File:** `components/InputSection.js`

### 4.3. ActionButton

- Tạo các nút chức năng.
- Sử dụng TouchableOpacity.
- Gồm ba nút Sao chép, Dán và Xóa.
- Có màu sắc riêng cho từng nút.

**File:** `components/ActionButton.js`

### 4.4. ResultSection

- Hiển thị nội dung được dán từ Clipboard.
- Hiển thị thông báo mặc định khi chưa có nội dung.

**File:** `components/ResultSection.js`

### 4.5. NotificationModal

- Hiển thị hộp thoại thông báo.
- Hiển thị nội dung thông báo tương ứng với từng thao tác.
- Có nút OK để đóng thông báo.

**File:** `components/NotificationModal.js`

## 5. Các đoạn code chính

### 5.1. Import thư viện

    import React, { useState } from 'react';
    
    import {
    
      View, Keyboard
      
    } from 'react-native';

    
    import * as Clipboard from 'expo-clipboard';

### 5.2. Khai báo State

Sử dụng useState để quản lý nội dung nhập, nội dung được dán, thông báo và nội dung đã sao chép.

    const [text, setText] = useState('');
    
    const [result, setResult] = useState('');
    
    const [thongBao, setThongBao] = useState('');
    
    const [copiedText, setCopiedText] = useState('');

### 5.3. Hàm hiển thị thông báo

    const baoLoi = (noidung) => {
    
      setThongBao(noidung);
      
    };

### 5.4. Chức năng sao chép

Kiểm tra nội dung nhập, sao chép văn bản vào Clipboard và tự động ẩn bàn phím.

    const saoChep = async () => {
    
      if (text.trim() === '') {
      
        baoLoi('Vui lòng nhập nội dung!');
        
        return;
        
      }
    
    
      setCopiedText(text);
    
    
      try {
      
        await Clipboard.setStringAsync(text);
        
      } catch (error) {
      
        // Vẫn lưu nội dung để sử dụng trong ứng dụng
        
      }
    
    
      Keyboard.dismiss();
      
      baoLoi('Đã sao chép thành công!');
      
    };

### 5.5. Chức năng dán

Đọc nội dung từ Clipboard. Nếu không đọc được Clipboard thì sử dụng nội dung đã sao chép được lưu trong ứng dụng.

    const dan = async () => {
    
      try {
      
        const noiDung = await Clipboard.getStringAsync();

    
        if (noiDung.trim() !== '') {
        
          setResult(noiDung);
          
          baoLoi('Đã dán nội dung thành công!');
          
        } else {
        
          baoLoi('Clipboard đang trống!');
          
        }
        
      } catch (error) {
      
        if (copiedText !== '') {
        
          setResult(copiedText);
          
          baoLoi('Đã dán nội dung thành công!');
          
        } else {
        
          baoLoi('Không thể đọc Clipboard. Hãy sao chép nội dung trước!');
          
        }
        
      }
      
    };

### 5.6. Chức năng xóa

    const xoa = () => {
    
      setText('');
      
      setResult('');
      
      setCopiedText('');
      
      Keyboard.dismiss();
      
      baoLoi('Đã xóa nội dung thành công!');
      
    };

### 5.7. Hiển thị số ký tự

    <Text>Số ký tự: {text.length}</Text>

### 5.8. Sử dụng component trong App.js

    <Header />

    
    <InputSection
    
      text={text}
      
      setText={setText}
      
    />

    
    <ActionButton
    
      title="Sao chép"
      
      color="#2563EB"
      
      onPress={saoChep}
      
    />

    
    <ActionButton
    
      title="Dán"
      
      color="#16A34A"
      
      onPress={dan}
      
    />

    
    <ActionButton
    
      title="Xóa"
      
      color="#EF4444"
      
      onPress={xoa}
      
    />

    
    <ResultSection result={result} />

    
    <NotificationModal
    
      thongBao={thongBao}
      
      dongThongBao={() => setThongBao('')}
      
    />

## 6. Hình ảnh giao diện và các component

### 6.1. Giao diện chính

![Giao diện chính](images/01_GiaoDienChinh.png)

### 6.2. Component Header

![Header](images/02_Header.png)

### 6.3. Component InputSection

![InputSection](images/03_InputSection.png)

### 6.4. Component ActionButton

![ActionButton](images/04_ActionButton.png)

### 6.5. Component ResultSection

![ResultSection](images/05_ResultSection.png)

### 6.6. Component NotificationModal

![NotificationModal](images/06_NotificationModal.png)

## 7. Hình ảnh các chức năng

### 7.1. Chức năng sao chép

![Sao chép](images/07_SaoChep.png)

### 7.2. Chức năng dán

![Dán](images/08_Dan.png)

### 7.3. Chức năng xóa

![Xóa](images/09_Xoa.png)

### 7.4. Kiểm tra nội dung trống

![Kiểm tra nội dung trống](images/10_KiemTraRong.png)
