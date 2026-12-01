# BÀI TẬP 02: ỨNG DỤNG SAO CHÉP VĂN BẢN

## 1. Link ứng dụng Expo

https://snack.expo.dev/@anhtien_105/clipboardapp

## 2. Các chức năng của ứng dụng

- Nhập nội dung văn bản.
- Sao chép nội dung vào Clipboard.
- Dán nội dung từ Clipboard.
- Xóa nội dung đã nhập và nội dung đã dán.
- Hiển thị số ký tự đang nhập.
- Tự động ẩn bàn phím sau khi sao chép.
- Kiểm tra trường hợp chưa nhập nội dung.
- Hiển thị thông báo sau mỗi thao tác.

## 3. Các thành phần sử dụng

| Thành phần | Chức năng |
|---|---|
| View | Hiển thị giao diện |
| Text | Hiển thị văn bản |
| TextInput | Nhập nội dung |
| TouchableOpacity | Tạo nút chức năng |
| useState | Quản lý trạng thái |
| Keyboard | Ẩn bàn phím |
| Clipboard | Sao chép và dán văn bản |
| Modal / View | Hiển thị thông báo |

## 4. Các đoạn code chính

### 4.1. Import thư viện

    import React, { useState } from 'react';

    import {

      View, Text, TextInput, Keyboard, TouchableOpacity
  
    } from 'react-native';

    import * as Clipboard from 'expo-clipboard';

### 4.2. Khai báo State

Sử dụng useState để quản lý nội dung nhập, nội dung được dán, thông báo và nội dung đã sao chép.

    const [text, setText] = useState('');

    const [result, setResult] = useState('');

    const [thongBao, setThongBao] = useState('');

    const [copiedText, setCopiedText] = useState('');

### 4.3. Hàm hiển thị thông báo

    const baoLoi = (noidung) => {
    
      setThongBao(noidung);
      
    };

### 4.4. Chức năng sao chép

Kiểm tra nội dung nhập, lưu nội dung và thực hiện sao chép vào Clipboard. Sau khi sao chép, bàn phím tự động ẩn và thông báo được hiển thị.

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

### 4.5. Chức năng dán

Lấy nội dung từ Clipboard. Nếu không đọc được Clipboard thì sử dụng nội dung đã sao chép được lưu trong ứng dụng.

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

### 4.6. Chức năng xóa

Xóa nội dung đã nhập, nội dung được dán và nội dung đã sao chép trong ứng dụng.

    const xoa = () => {
    
      setText('');
      
      setResult('');
      
      setCopiedText('');
      
      Keyboard.dismiss();
      
      baoLoi('Đã xóa nội dung thành công!');
      
    };

### 4.7. Ô nhập nội dung

Sử dụng TextInput để nhập văn bản và onChangeText để cập nhật nội dung.

    <TextInput
    
      multiline
      
      value={text}
      
      onChangeText={setText}
      
      placeholder="Nhập văn bản..."
      
    />

### 4.8. Hiển thị số ký tự

Sử dụng thuộc tính length để đếm số ký tự đang nhập.

    <Text>Số ký tự: {text.length}</Text>

### 4.9. Các nút chức năng

Sử dụng TouchableOpacity để tạo ba nút Sao chép, Dán và Xóa.

    <TouchableOpacity onPress={saoChep}>
    
      <Text>Sao chép</Text>
      
    </TouchableOpacity>

    
    <TouchableOpacity onPress={dan}>
    
      <Text>Dán</Text>
      
    </TouchableOpacity>

    
    <TouchableOpacity onPress={xoa}>
    
      <Text>Xóa</Text>
      
    </TouchableOpacity>

### 4.10. Hiển thị nội dung được dán

    <Text style={{ marginTop: 10 }}>
    
      {result || 'Chưa có nội dung'}
      
    </Text>

### 4.11. Hiển thị thông báo

Sử dụng điều kiện thongBao !== '' để hiển thị hộp thông báo. Nút OK dùng để đóng thông báo.

    {thongBao !== '' && (
    
      <View>
      
        <Text>Thông báo</Text>

    
        <Text>{thongBao}</Text>

    
        <TouchableOpacity
        
          onPress={() => setThongBao('')}
          
        >
          <Text>OK</Text>
          
        </TouchableOpacity>
        
      </View>
      
    )}

## 5. Hình ảnh giao diện ứng dụng

### Hình 1: Giao diện chính

![Giao diện chính](images/01_GiaoDien.png)

### Hình 2: Chức năng sao chép

![Sao chép](images/02_SaoChep.png)

### Hình 3: Chức năng dán

![Dán](images/03_Dan.png)

### Hình 4: Chức năng xóa

![Xóa](images/04_Xoa.png)

### Hình 5: Kiểm tra nội dung trống

![Kiểm tra nội dung trống](images/05_KiemTraRong.png)
