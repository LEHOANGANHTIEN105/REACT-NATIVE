# BÀI TẬP 3. ỨNG DỤNG QUẢN LÝ SINH VIÊN (STUDENT MANAGER)

## 1. Link ứng dụng

https://snack.expo.dev/@anhtien_105/studentapp

## 2. Các chức năng chính

- Xem danh sách sinh viên.
- Thêm sinh viên mới.
- Chỉnh sửa thông tin sinh viên.
- Xóa sinh viên.
- Tìm kiếm sinh viên theo mã hoặc họ tên.
- Lọc sinh viên theo lớp.
- Sắp xếp sinh viên theo họ tên và điểm số.
- Quản lý danh sách lớp học.
- Thống kê số lượng sinh viên và kết quả học tập theo lớp.
- Lưu trữ dữ liệu bằng SQLite.

## 3. Cấu trúc các Component

| Component | Chức năng |
|---|---|
| Header.js | Hiển thị tiêu đề, mô tả và icon |
| StudentCard.js | Hiển thị thông tin sinh viên |
| ClassCard.js | Hiển thị thông tin lớp học |
| SearchBar.js | Tìm kiếm sinh viên |

## 4. Mã nguồn và sự thay đổi giao diện Component

### 4.1. Header.js – Phần tiêu đề

**Chức năng:**
- Hiển thị tên màn hình.
- Hiển thị nội dung mô tả.
- Hiển thị icon riêng cho từng màn hình.
- Thiết kế nền màu Minimal Gray và khung icon bo góc.

**Đoạn code chính:**

```jsx
export default function Header({
  title = 'Student App',
  subtitle = 'Quản lý lớp học và sinh viên',
  icon,
}) {
  const getIcon = () => {
    if (icon && icon !== '?' && !icon.includes('👨‍🎓')) {
      return icon;
    }

    const screenTitle = title.toLowerCase();

    if (screenTitle.includes('sinh viên')) {
      return 'people-outline';
    }

    if (screenTitle.includes('lớp học')) {
      return 'school-outline';
    }

    if (screenTitle.includes('thống kê')) {
      return 'bar-chart-outline';
    }

    return 'school-outline';
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.content}>
          <View style={styles.brandRow}>
            <View style={styles.brandDot} />
            <Text style={styles.smallText}>
              STUDENT APP
            </Text>
          </View>

          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>

        <View style={styles.iconBox}>
          <Ionicons
            name={getIcon()}
            size={27}
            color={COLORS.white}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
```

**Hình ảnh giao diện:**

<img src="images/05-header.jpg" width="500">

### 4.2. StudentCard.js – Thẻ thông tin sinh viên

**Chức năng:**
- Hiển thị họ tên và mã sinh viên.
- Hiển thị lớp, email và số điện thoại.
- Hiển thị điểm số.
- Có nút chỉnh sửa và xóa sinh viên.

**Đoạn code chính:**

```jsx
export default function StudentCard({
  item,
  onEdit,
  onDelete,
}) {
  const firstLetter = item.fullname
    ? item.fullname.trim().charAt(0).toUpperCase()
    : '?';

  const score = Number(item.score || 0).toFixed(1);

  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {firstLetter}
        </Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {item.fullname || 'Chưa có tên'}
        </Text>

        <View style={styles.detailRow}>
          <Ionicons name="id-card-outline" size={13} />
          <Text style={styles.detail}>
            {item.code || 'Chưa có mã'}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons name="school-outline" size={13} />
          <Text style={styles.detail}>
            {item.class_name || 'Chưa có lớp'}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons name="mail-outline" size={13} />
          <Text style={styles.detail} numberOfLines={1}>
            {item.email || 'Chưa có email'}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons name="call-outline" size={13} />
          <Text style={styles.detail}>
            {item.phone || 'Chưa có số điện thoại'}
          </Text>
        </View>

        <View style={styles.scoreBadge}>
          <Ionicons name="stats-chart-outline" size={13} />
          <Text style={styles.scoreText}>
            Điểm: {score}/10
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => onEdit?.(item)}
        >
          <Ionicons name="create-outline" size={18} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete?.(item)}
        >
          <Ionicons name="trash-outline" size={18} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
```

**Hình ảnh giao diện:**

<img src="images/06-student-card.jpg" width="500">

### 4.3. ClassCard.js – Thẻ thông tin lớp học

**Chức năng:**
- Hiển thị tên lớp.
- Hiển thị số lượng sinh viên.
- Hiển thị điểm trung bình.
- Hỗ trợ chỉnh sửa và xóa lớp học.

**Đoạn code chính:**

```jsx
export default function ClassCard({
  item,
  onEdit,
  onDelete,
}) {
  const studentCount = Number(item.student_count || 0);

  const averageScore = Number(
    item.average_score || 0
  ).toFixed(2);

  return (
    <View style={styles.card}>
      <View style={styles.iconBox}>
        <Ionicons
          name="school-outline"
          size={27}
          color={COLORS.primary}
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {item.name}
        </Text>

        <View style={styles.detailRow}>
          <Ionicons name="people-outline" size={14} />
          <Text style={styles.detail}>
            {studentCount} sinh viên
          </Text>
        </View>

        <View style={styles.scoreRow}>
          <Ionicons name="stats-chart-outline" size={14} />
          <Text style={styles.score}>
            Điểm trung bình: {averageScore}
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          onPress={() => onEdit?.(item)}
          style={styles.editButton}
        >
          <Ionicons name="create-outline" size={18} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onDelete?.(item)}
          style={styles.deleteButton}
        >
          <Ionicons name="trash-outline" size={18} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
```

**Hình ảnh giao diện:**

<img src="images/07-class-card.jpg" width="500">

### 4.4. SearchBar.js – Thanh tìm kiếm

**Chức năng:**
- Tạo thanh tìm kiếm.
- Nhập từ khóa tìm kiếm.
- Tìm sinh viên theo mã hoặc họ tên.

**Đoạn code chính:**

```jsx
export default function SearchBar({
  value,
  onChangeText,
  placeholder = 'Tìm mã hoặc họ tên sinh viên...',
}) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search-outline"
        size={20}
        color={COLORS.primary}
        style={styles.searchIcon}
      />

      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={COLORS.gray}
        value={value}
        onChangeText={onChangeText}
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="while-editing"
        returnKeyType="search"
      />

      {value ? (
        <TouchableOpacity
          onPress={() => onChangeText('')}
          style={styles.clearButton}
        >
          <Ionicons
            name="close-circle"
            size={19}
            color={COLORS.gray}
          />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}
```

**Hình ảnh giao diện:**

<img src="images/08-search-bar.jpg" width="500">

## 5. Các màn hình của ứng dụng

### 5.1. Trang chủ

<img src="images/01-home.jpg" width="500">

### 5.2. Quản lý sinh viên

<img src="images/02-student.jpg" width="500">

### 5.3. Quản lý lớp học

<img src="images/03-class.jpg" width="500">

### 5.4. Thống kê

<img src="images/04-statistics.jpg" width="500">

## 6. Kết luận

Ứng dụng giúp quản lý thông tin sinh viên và lớp học thuận tiện, dễ sử dụng.
