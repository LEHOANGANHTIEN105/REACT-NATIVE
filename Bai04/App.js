import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';

import HomeScreen from './screens/HomeScreen';
import StatisticsScreen from './screens/StatisticsScreen';

import NoteFormModal from './components/NoteFormModal';
import BackupModal from './components/BackupModal';

import {
  loadNotes,
  saveNotes,
  backupNotes,
  restoreNotes,
  clearNotes,
} from './services/noteStorage';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState('Tất cả');

  const [formVisible, setFormVisible] = useState(false);
  const [backupVisible, setBackupVisible] = useState(false);
  const [showStatistics, setShowStatistics] = useState(false);

  const [editingNote, setEditingNote] = useState(null);

  // Đọc dữ liệu khi mở ứng dụng
  useEffect(() => {
    const initialize = async () => {
      const data = await loadNotes();

      if (data === null) {
        Alert.alert(
          'Thông báo',
          'Không thể đọc dữ liệu nhật ký. Bạn có thể thử khôi phục từ bản sao lưu.'
        );

        setNotes([]);
      } else {
        setNotes(data);
      }

      setLoading(false);
    };

    initialize();
  }, []);

  // Thêm hoặc cập nhật nhật ký
  const handleSaveNote = async (note) => {
    const updatedNotes = editingNote
      ? notes.map((item) =>
          item.id === note.id ? note : item
        )
      : [note, ...notes];

    const success = await saveNotes(updatedNotes);

    if (!success) {
      Alert.alert('Lỗi', 'Không thể lưu nhật ký!');
      return;
    }

    setNotes(updatedNotes);
    setFormVisible(false);
    setEditingNote(null);

    Alert.alert(
      'Thành công',
      editingNote
        ? 'Đã cập nhật nhật ký!'
        : 'Đã thêm nhật ký mới!'
    );
  };

  // Xóa nhật ký
  const handleDeleteNote = (id) => {
    Alert.alert(
      'Xóa nhật ký',
      'Bạn có chắc chắn muốn xóa nhật ký này không?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            const updatedNotes = notes.filter(
              (item) => item.id !== id
            );

            const success = await saveNotes(updatedNotes);

            if (success) {
              setNotes(updatedNotes);
              Alert.alert('Thành công', 'Đã xóa nhật ký!');
            } else {
              Alert.alert('Lỗi', 'Không thể xóa nhật ký!');
            }
          },
        },
      ]
    );
  };

  // Sao lưu
  const handleBackup = async () => {
    const success = await backupNotes(notes);

    if (success) {
      Alert.alert(
        'Thành công',
        'Đã sao lưu nhật ký vào backup_notes.json!'
      );
    } else {
      Alert.alert('Lỗi', 'Không thể sao lưu dữ liệu!');
    }
  };

  // Khôi phục
  const handleRestore = async () => {
    const result = await restoreNotes();

    if (!result.success) {
      Alert.alert('Thông báo', result.message);
      return;
    }

    setNotes(result.data);
    setSearch('');
    setSelectedCategory('Tất cả');
    setShowStatistics(false);

    Alert.alert('Thành công', 'Đã khôi phục nhật ký!');
  };

  // Xóa toàn bộ dữ liệu
  const handleClearAll = async () => {
    const success = await clearNotes();

    if (success) {
      setNotes([]);
      setSearch('');
      setSelectedCategory('Tất cả');
      setShowStatistics(false);

      Alert.alert(
        'Thành công',
        'Đã xóa toàn bộ nhật ký!'
      );
    } else {
      Alert.alert('Lỗi', 'Không thể xóa dữ liệu!');
    }
  };

  // Lọc nhật ký
  const filteredNotes = notes.filter((note) => {
    const keyword = search.trim().toLowerCase();

    const matchSearch =
      (note.title || '').toLowerCase().includes(keyword) ||
      (note.content || '').toLowerCase().includes(keyword);

    const matchCategory =
      selectedCategory === 'Tất cả' ||
      note.category === selectedCategory;

    return matchSearch && matchCategory;
  });

  // Mở form thêm
  const openAddForm = () => {
    setEditingNote(null);
    setFormVisible(true);
  };

  // Mở form sửa
  const openEditForm = (note) => {
    setEditingNote(note);
    setFormVisible(true);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loading}>
        <Text style={styles.loadingText}>
          Đang mở cuốn nhật ký...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8F5EF"
      />

      {showStatistics ? (
        <StatisticsScreen
          notes={notes}
          onBack={() => setShowStatistics(false)}
        />
      ) : (
        <HomeScreen
          notes={notes}
          filteredNotes={filteredNotes}
          search={search}
          setSearch={setSearch}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          onAdd={openAddForm}
          onEdit={openEditForm}
          onDelete={handleDeleteNote}
          onBackup={() => setBackupVisible(true)}
          onStatistics={() => setShowStatistics(true)}
        />
      )}

      <NoteFormModal
        visible={formVisible}
        note={editingNote}
        onSave={handleSaveNote}
        onClose={() => {
          setFormVisible(false);
          setEditingNote(null);
        }}
      />

      <BackupModal
        visible={backupVisible}
        onClose={() => setBackupVisible(false)}
        onBackup={handleBackup}
        onRestore={handleRestore}
        onClear={handleClearAll}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5EF',
  },

  loading: {
    flex: 1,
    backgroundColor: '#F8F5EF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    color: '#668DA8',
    fontSize: 15,
    fontWeight: '600',
  },
});
