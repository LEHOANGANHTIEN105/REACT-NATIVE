# BÀI TẬP 02 – ỨNG DỤNG NHẬT KÝ ĐIỆN TỬ (MY DIARY)

## 1. Link ứng dụng Expo

[My Diary – Nhật ký điện tử](https://snack.expo.dev/)

*Thay đường dẫn trên bằng link Expo Snack thực tế của ứng dụng.*

## 2. Giới thiệu ứng dụng

My Diary là ứng dụng nhật ký điện tử được xây dựng bằng React Native và Expo. Ứng dụng cho phép người dùng tạo, chỉnh sửa, xóa, tìm kiếm và quản lý các ghi chú cá nhân theo từng danh mục.

Dữ liệu nhật ký được lưu trữ trong tệp `notes.json` bằng thư viện `expo-file-system`. Ứng dụng hỗ trợ sao lưu, khôi phục dữ liệu và tự động đọc dữ liệu khi khởi động.

## 3. Các chức năng chính

- Thêm ghi chú mới.
- Chỉnh sửa nội dung ghi chú.
- Xóa ghi chú.
- Tìm kiếm ghi chú theo tiêu đề và nội dung.
- Phân loại ghi chú theo danh mục.
- Hiển thị danh sách ghi chú bằng FlatList.
- Hiển thị số lượng ghi chú theo từng danh mục.
- Hiển thị ngày cập nhật của ghi chú.
- Lưu dữ liệu vào tệp `notes.json`.
- Tự động đọc dữ liệu khi mở ứng dụng.
- Sao lưu dữ liệu vào tệp `backup_notes.json`.
- Khôi phục dữ liệu từ bản sao lưu.
- Xóa toàn bộ dữ liệu nhật ký.
- Xử lý trường hợp tệp không tồn tại hoặc dữ liệu không hợp lệ.
- Hiển thị thông báo khi thêm, sửa, xóa, sao lưu và khôi phục dữ liệu.

## 4. Các thành phần (Components)

### 4.1. Header

- Hiển thị tên ứng dụng My Diary.
- Hiển thị biểu tượng nhật ký.
- Giới thiệu ứng dụng.
- Thiết kế giao diện theo tông màu xanh nhẹ nhàng.

Cách sử dụng:

```jsx
<Header />
```

![Component Header](images/01-home.png)

### 4.2. SummaryCard

- Hiển thị tổng số ghi chú hiện có.
- Cập nhật số lượng khi thêm hoặc xóa ghi chú.
- Giúp người dùng theo dõi số trang nhật ký đã viết.

Cách sử dụng:

```jsx
<SummaryCard
  total={notes.length}
/>
```

![Component SummaryCard](images/02-summary.png)

### 4.3. CategoryFilter

- Hiển thị danh sách danh mục ghi chú.
- Cho phép lọc ghi chú theo danh mục.
- Hiển thị biểu tượng riêng cho từng danh mục.
- Hỗ trợ danh mục Tất cả, Học tập, Công việc, Cá nhân, Cảm xúc, Kỷ niệm và Khác.

Cách sử dụng:

```jsx
<CategoryFilter
  selectedCategory={selectedCategory}
  onSelect={setSelectedCategory}
/>
```

![Component CategoryFilter](images/03-category.png)

### 4.4. SearchBar

- Nhập từ khóa tìm kiếm.
- Tìm kiếm theo tiêu đề ghi chú.
- Tìm kiếm theo nội dung ghi chú.
- Cập nhật danh sách kết quả theo từ khóa.

Cách sử dụng:

```jsx
<SearchBar
  value={search}
  onChangeText={setSearch}
/>
```

![Component SearchBar](images/04-search.png)

### 4.5. NoteCard

- Hiển thị thông tin từng ghi chú.
- Hiển thị tiêu đề và nội dung.
- Hiển thị danh mục và ngày cập nhật.
- Có nút chỉnh sửa và xóa ghi chú.

Cách sử dụng:

```jsx
<NoteCard
  note={item}
  onEdit={() => onEdit(item)}
  onDelete={() => onDelete(item.id)}
/>
```

![Component NoteCard](images/05-note-card.png)

### 4.6. NoteFormModal

- Hiển thị biểu mẫu thêm ghi chú.
- Cho phép nhập tiêu đề và nội dung.
- Cho phép chọn danh mục.
- Tự động tạo mã ghi chú.
- Hiển thị ngày tạo và ngày cập nhật.
- Hỗ trợ chỉnh sửa ghi chú đã có.
- Kiểm tra dữ liệu trước khi lưu.

Cách sử dụng:

```jsx
<NoteFormModal
  visible={formVisible}
  note={editingNote}
  onSave={handleSaveNote}
  onClose={() => {
    setFormVisible(false);
    setEditingNote(null);
  }}
/>
```

![Component NoteFormModal](images/06-add-note.png)

![Component NoteFormModal](images/07-edit-note.png)

### 4.7. EmptyState

- Hiển thị thông báo khi chưa có ghi chú.
- Hiển thị nội dung phù hợp khi tìm kiếm không có kết quả.
- Hướng dẫn người dùng tạo ghi chú mới.

Cách sử dụng:

```jsx
<EmptyState
  searching={isSearching}
/>
```

![Component EmptyState](images/08-empty-state.png)

### 4.8. BackupModal

- Hiển thị các chức năng quản lý dữ liệu.
- Cho phép sao lưu ghi chú.
- Cho phép khôi phục dữ liệu từ bản sao lưu.
- Cho phép xóa toàn bộ ghi chú.
- Hiển thị hộp thoại xác nhận trước khi xóa dữ liệu.

Cách sử dụng:

```jsx
<BackupModal
  visible={backupVisible}
  onClose={() => setBackupVisible(false)}
  onBackup={handleBackup}
  onRestore={handleRestore}
  onClear={handleClearAll}
/>
```

![Component BackupModal](images/09-backup.png)

![Component BackupModal](images/10-restore.png)

### 4.9. StatisticsScreen

- Hiển thị tổng số ghi chú.
- Hiển thị số lượng danh mục đã sử dụng.
- Xác định danh mục có nhiều ghi chú nhất.
- Thống kê số lượng ghi chú theo từng danh mục.
- Hiển thị tỷ lệ phần trăm bằng biểu đồ thanh.
- Tự động cập nhật khi thêm hoặc xóa ghi chú.

Cách sử dụng:

```jsx
<StatisticsScreen
  notes={notes}
  onBack={() => setShowStatistics(false)}
/>
```

![Component StatisticsScreen](images/11-statistics.png)

## 5. Lưu trữ dữ liệu bằng expo-file-system

Ứng dụng sử dụng thư viện `expo-file-system` để lưu trữ dữ liệu nhật ký dưới dạng JSON.

### 5.1. Tệp lưu trữ

- `notes.json`: Lưu danh sách ghi chú chính.
- `backup_notes.json`: Lưu dữ liệu sao lưu.

Các tệp được lưu trong thư mục tài liệu của ứng dụng.

### 5.2. Đọc dữ liệu khi khởi động

```javascript
useEffect(() => {
  const initialize = async () => {
    const data = await loadNotes();

    if (data === null) {
      setNotes([]);
    } else {
      setNotes(data);
    }

    setLoading(false);
  };

  initialize();
}, []);
```

Ứng dụng tự động đọc dữ liệu từ `notes.json` khi khởi động. Nếu tệp chưa tồn tại hoặc dữ liệu không hợp lệ, ứng dụng xử lý và hiển thị thông báo phù hợp.

### 5.3. Lưu dữ liệu

```javascript
const success = await saveNotes(updatedNotes);

if (success) {
  setNotes(updatedNotes);
}
```

Dữ liệu được cập nhật vào tệp `notes.json` sau khi người dùng thêm, sửa hoặc xóa ghi chú.

### 5.4. Sao lưu dữ liệu

```javascript
const handleBackup = async () => {
  const success = await backupNotes(notes);

  if (success) {
    Alert.alert(
      'Thành công',
      'Đã sao lưu nhật ký!'
    );
  } else {
    Alert.alert(
      'Lỗi',
      'Không thể sao lưu dữ liệu!'
    );
  }
};
```

Dữ liệu được sao chép vào tệp `backup_notes.json` để sử dụng khi cần khôi phục.

### 5.5. Khôi phục dữ liệu

```javascript
const handleRestore = async () => {
  const result = await restoreNotes();

  if (!result.success) {
    Alert.alert('Thông báo', result.message);
    return;
  }

  setNotes(result.data);
  setSearch('');
  setSelectedCategory('Tất cả');

  Alert.alert(
    'Thành công',
    'Đã khôi phục nhật ký!'
  );
};
```

Ứng dụng đọc dữ liệu từ tệp sao lưu và cập nhật lại danh sách ghi chú.

### 5.6. Xóa toàn bộ dữ liệu

```javascript
const handleClearAll = async () => {
  const success = await clearNotes();

  if (success) {
    setNotes([]);
    setSearch('');
    setSelectedCategory('Tất cả');

    Alert.alert(
      'Thành công',
      'Đã xóa toàn bộ nhật ký!'
    );
  } else {
    Alert.alert(
      'Lỗi',
      'Không thể xóa dữ liệu!'
    );
  }
};
```

## 6. Thống kê số lượng ghi chú theo danh mục

Ứng dụng hỗ trợ thống kê số lượng ghi chú trong từng danh mục.

Các danh mục bao gồm:

- Học tập.
- Công việc.
- Cá nhân.
- Cảm xúc.
- Kỷ niệm.
- Khác.

Ví dụ cách tính số lượng:

```javascript
const count = notes.filter(
  (note) => note.category === category
).length;
```

Tỷ lệ phần trăm được tính theo công thức:

```javascript
const percent =
  totalNotes > 0
    ? Math.round((count / totalNotes) * 100)
    : 0;
```

## 7. Kiểm thử ứng dụng

Ứng dụng được kiểm thử theo các nội dung sau:

- Tạo ít nhất 10 ghi chú với nội dung và danh mục khác nhau.
- Kiểm tra hiển thị danh sách bằng FlatList.
- Kiểm tra chỉnh sửa thông tin ghi chú.
- Kiểm tra xóa ghi chú.
- Kiểm tra tìm kiếm theo tiêu đề và nội dung.
- Kiểm tra lọc ghi chú theo danh mục.
- Kiểm tra số lượng ghi chú theo từng danh mục.
- Kiểm tra dữ liệu được lưu vào `notes.json`.
- Đóng và mở lại ứng dụng để kiểm tra dữ liệu.
- Thực hiện sao lưu dữ liệu vào `backup_notes.json`.
- Xóa toàn bộ dữ liệu ghi chú.
- Khôi phục dữ liệu từ bản sao lưu.
- Kiểm tra dữ liệu sau khi khôi phục.
- Kiểm tra trường hợp tệp không tồn tại hoặc dữ liệu JSON không hợp lệ.

### Kết quả kiểm thử

Ứng dụng đáp ứng các chức năng quản lý ghi chú, lưu trữ, sao lưu và khôi phục dữ liệu theo yêu cầu bài tập. 

![Kết quả kiểm thử](images/12-test-result.png)

## 9. Công nghệ và thư viện sử dụng

- React Native.
- Expo Snack.
- JavaScript.
- React Hooks: `useState`, `useEffect`.
- FlatList.
- expo-file-system.
- @expo/vector-icons.

## 10. Kết luận

Ứng dụng My Diary đã xây dựng được giao diện nhật ký với các chức năng quản lý nhật ký cơ bản. Người dùng có thể thêm, sửa, xóa, tìm kiếm và phân loại nhật ký một cách thuận tiện.

Bên cạnh đó, ứng dụng sử dụng `expo-file-system` để lưu dữ liệu vào tệp JSON, hỗ trợ sao lưu, khôi phục và xử lý các trường hợp dữ liệu không hợp lệ.
