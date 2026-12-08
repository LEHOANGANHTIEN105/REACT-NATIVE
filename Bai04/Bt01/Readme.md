# BÀI TẬP 01 – ỨNG DỤNG CÀI ĐẶT CÁ NHÂN (MY SETTINGS)

## 1. Link ứng dụng Expo

https://snack.expo.dev/@anhtien_105/settingsapp

## 3. Các chức năng chính

- Nhập và chỉnh sửa họ tên.
- Nhập và chỉnh sửa email.
- Thay đổi ngôn ngữ Tiếng Việt và English.
- Thay đổi cỡ chữ Nhỏ, Vừa, Lớn.
- Chuyển đổi giao diện sáng và tối.
- Bật và tắt thông báo bằng Switch.
- Tự động lưu cấu hình bằng AsyncStorage.
- Tự động khôi phục cấu hình khi mở lại ứng dụng.
- Khôi phục cài đặt mặc định.
- Hiển thị hộp thoại xác nhận trước khi đặt lại.

## 4. Các thành phần (Components)

### 4.1. Header

- Hiển thị tiêu đề Cài đặt cá nhân.
- Hiển thị biểu tượng hoa.
- Giới thiệu ứng dụng.
- Thay đổi màu chữ theo giao diện sáng/tối.

Cách sử dụng:

<Header colors={colors} />

![Component Header](images/01-home.jpg)

### 4.2. ProfileSection

- Nhập họ tên.
- Nhập email.
- Hiển thị biểu tượng thông tin cá nhân.
- Cho phép chỉnh sửa thông tin.
- Thay đổi màu nền và màu chữ theo giao diện.
- Thay đổi cỡ chữ theo lựa chọn của người dùng.

**Các dòng code chính:**

```jsx
<ProfileSection
  colors={colors}
  name={settings.name}
  email={settings.email}
  setName={(value) => updateSetting('name', value)}
  setEmail={(value) => updateSetting('email', value)}
  fontSize={fontSize}
/>
```

![Component ProfileSection](images/02-profile.jpg)

### 4.3. SettingItem

- Hiển thị tùy chọn ngôn ngữ.
- Thay đổi cỡ chữ.
- Hiển thị giá trị cài đặt hiện tại.
- Cho phép người dùng chọn tùy chỉnh.

**Các dòng code chính:**

```jsx
<SettingItem
  icon="language-outline"
  title="Ngôn ngữ"
  value={settings.language}
  colors={colors}
  onPress={chooseLanguage}
  fontSize={fontSize}
/>

<SettingItem
  icon="text-outline"
  title="Cỡ chữ"
  value={settings.fontSize}
  colors={colors}
  onPress={chooseFontSize}
  fontSize={fontSize}
/>
```

![Component SettingItem](images/03-language-font.jpg)

### 4.4. ThemeSwitch

- Chuyển đổi giao diện sáng/tối.
- Thay đổi màu sắc toàn bộ ứng dụng.
- Bật/tắt thông báo bằng Switch.

**Các dòng code chính:**

```jsx
<Switch
  value={settings.darkMode}
  onValueChange={(value) =>
    updateSetting('darkMode', value)
  }
/>

<Switch
  value={settings.notifications}
  onValueChange={(value) =>
    updateSetting('notifications', value)
  }
/>
```

![Component SettingItem](images/04-dark-mode.jpg)

![Component SettingItem](images/05-notification.jpg)

### 4.5. ResetModal

- Hiển thị hộp thoại xác nhận khôi phục.
- Có nút Hủy và Khôi phục.
- Đưa cấu hình về mặc định khi xác nhận.

**Các dòng code chính:**

```jsx
<ResetModal
  visible={resetVisible}
  colors={colors}
  onCancel={() => setResetVisible(false)}
  onConfirm={resetSettings}
/>
```

![Component ResetModal](images/06-reset-confirm.jpg)

![Component ResetModal](images/07-reset-success.jpg)

## 5. Lưu trữ dữ liệu bằng AsyncStorage

Ứng dụng sử dụng AsyncStorage để lưu toàn bộ cấu hình cá nhân.

### 5.1. Tự động lưu dữ liệu

```javascript
useEffect(() => {
    if (!loading) {
      saveSettings(settings);
    }
  }, [settings, loading]);
```

### 5.2. Cập nhật cài đặt

```javascript
const updateSetting = (key, value) => {
  setSettings(previous => ({
    ...previous,
    [key]: value,
  }));
};
```

Dữ liệu được tự động lưu khi người dùng thay đổi cài đặt và được khôi phục khi mở lại ứng dụng.

### 5.3. Khôi phục dữ liệu khi mở ứng dụng

```javascript
useEffect(() => {
  const initialize = async () => {
    try {
      const saved = await loadSettings();

      if (saved) {
        setSettings({
          ...DEFAULT_SETTINGS,
          ...saved,
        });
      }
    } catch (error) {
      Alert.alert('Thông báo', 'Không thể tải cài đặt!');
    } finally {
      setLoading(false);
    }
  };

  initialize();
}, []);
```

## 6. Chọn ngôn ngữ và cỡ chữ

### 6.1. Chọn ngôn ngữ

```javascript
const chooseLanguage = () => {
  Alert.alert(
    'Chọn ngôn ngữ',
    'Vui lòng chọn ngôn ngữ sử dụng',
    [
      {
        text: 'Tiếng Việt',
        onPress: () =>
          updateSetting('language', 'Tiếng Việt'),
      },
      {
        text: 'English',
        onPress: () =>
          updateSetting('language', 'English'),
      },
      {
        text: 'Hủy',
        style: 'cancel',
      },
    ]
  );
};
```

### 6.2. Chọn cỡ chữ

```javascript
const chooseFontSize = () => {
  Alert.alert(
    'Cỡ chữ',
    'Chọn kích thước chữ mong muốn',
    [
      {
        text: 'Nhỏ',
        onPress: () =>
          updateSetting('fontSize', 'Nhỏ'),
      },
      {
        text: 'Vừa',
        onPress: () =>
          updateSetting('fontSize', 'Vừa'),
      },
      {
        text: 'Lớn',
        onPress: () =>
          updateSetting('fontSize', 'Lớn'),
      },
      {
        text: 'Hủy',
        style: 'cancel',
      },
    ]
  );
};
```

## 7. Khôi phục cài đặt mặc định

Ứng dụng cho phép người dùng khôi phục toàn bộ cấu hình về giá trị mặc định.

```javascript
const resetSettings = async () => {
  setSettings({ ...DEFAULT_SETTINGS });
  setResetVisible(false);

  const success = await saveSettings(DEFAULT_SETTINGS);

  Alert.alert(
    success ? 'Thành công' : 'Thông báo',
    success
      ? 'Đã khôi phục cài đặt mặc định!'
      : 'Không thể lưu cài đặt. Vui lòng thử lại!'
  );
};
```

## 8. Kiểm thử ứng dụng

- Kiểm tra nhập và chỉnh sửa thông tin cá nhân.
- Kiểm tra thay đổi ngôn ngữ.
- Kiểm tra thay đổi cỡ chữ.
- Kiểm tra chuyển đổi giao diện sáng/tối.
- Kiểm tra bật/tắt thông báo.
- Đóng và mở lại ứng dụng để kiểm tra dữ liệu đã lưu.
- Kiểm tra hộp thoại xác nhận khôi phục.
- Kiểm tra chức năng đặt lại cấu hình mặc định.

## 9. Kết luận

Ứng dụng SettingsApp đã xây dựng được giao diện cài đặt thông tin cá nhân với các chức năng cần thiết.
