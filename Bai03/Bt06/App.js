import React, { useState, useEffect, useRef } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
  AppState,
  StatusBar,
  StyleSheet,
  Alert,
} from 'react-native';

import HomeScreen from './screens/HomeScreen';
import EditNoteScreen from './screens/EditNoteScreen';

import {
  saveNotes,
  loadNotes,
  saveDraft,
  loadDraft,
  clearDraft,
} from './utils/storage';

import { copyText } from './utils/clipboard';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);

  const notesRef = useRef([]);
  const draftRef = useRef(null);
  const editingRef = useRef(false);

  // Hàng đợi lưu bản nháp
  const draftSaveQueue = useRef(Promise.resolve());

  // Đồng bộ dữ liệu mới nhất
  useEffect(() => {
    notesRef.current = notes;
  }, [notes]);

  useEffect(() => {
    draftRef.current = draft;
  }, [draft]);

  useEffect(() => {
    editingRef.current = isEditing;
  }, [isEditing]);

  // Khởi tạo ứng dụng
  useEffect(() => {
    const initialize = async () => {
      try {
        const savedNotes = await loadNotes();
        const savedDraft = await loadDraft();

        const validNotes = Array.isArray(savedNotes)
          ? savedNotes
          : [];

        setNotes(validNotes);
        notesRef.current = validNotes;

        // Khôi phục bản nháp
        if (savedDraft) {
          setDraft(savedDraft);
          draftRef.current = savedDraft;

          setSelectedNote(savedDraft);
          setIsEditing(true);
          editingRef.current = true;
        }
      } catch (error) {
        console.log('Lỗi khởi tạo:', error);
      } finally {
        setLoading(false);
      }
    };

    initialize();
  }, []);

  // Lưu danh sách ghi chú
  const updateNotes = async (newNotes) => {
    const success = await saveNotes(newNotes);

    if (success === false) {
      throw new Error('Không thể lưu dữ liệu');
    }

    setNotes(newNotes);
    notesRef.current = newNotes;
  };

  // Lưu bản nháp ngay khi nhập
  const handleDraftChange = (newDraft) => {
    setDraft(newDraft);
    draftRef.current = newDraft;

    // Đảm bảo các lần lưu chạy lần lượt
    draftSaveQueue.current = draftSaveQueue.current
      .catch(() => {})
      .then(async () => {
        const success = await saveDraft(newDraft);

        if (success === false) {
          throw new Error('Không thể lưu bản nháp');
        }
      });

    return draftSaveQueue.current;
  };

  // Tự động lưu khi ứng dụng chuyển xuống nền
  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      async (nextState) => {
        if (
          nextState === 'background' ||
          nextState === 'inactive'
        ) {
          try {
            await saveNotes(notesRef.current);

            await draftSaveQueue.current.catch(() => {});

            if (editingRef.current && draftRef.current) {
              await saveDraft(draftRef.current);
            }
          } catch (error) {
            console.log('Lỗi tự động lưu:', error);
          }
        }
      }
    );

    return () => subscription.remove();
  }, []);

  // Thêm ghi chú
  const handleAdd = () => {
    // Nếu đang có bản nháp thì tiếp tục soạn bản nháp
    if (draftRef.current) {
      setSelectedNote(draftRef.current);
    } else {
      setSelectedNote(null);
    }

    editingRef.current = true;
    setIsEditing(true);
  };

  // Sửa ghi chú
  const handleEdit = (note) => {
    setSelectedNote(note);

    editingRef.current = true;
    setIsEditing(true);
  };

  // Lưu ghi chú chính thức
  const handleSave = async (note) => {
    try {
      // Chờ các thao tác lưu bản nháp hoàn tất
      await draftSaveQueue.current.catch(() => {});

      const exists = notesRef.current.some(
        item => String(item.id) === String(note.id)
      );

      const newNotes = exists
        ? notesRef.current.map(item =>
            String(item.id) === String(note.id)
              ? note
              : item
          )
        : [note, ...notesRef.current];

      await updateNotes(newNotes);

      // Xóa bản nháp sau khi lưu thành công
      await clearDraft();

      setDraft(null);
      draftRef.current = null;

      setSelectedNote(null);
      setIsEditing(false);
      editingRef.current = false;

      Alert.alert(
        'Thành công',
        'Ghi chú đã được lưu!'
      );
    } catch (error) {
      console.log('Lỗi lưu ghi chú:', error);

      Alert.alert(
        'Lỗi',
        'Không thể lưu ghi chú. Vui lòng thử lại.'
      );
    }
  };

  // Mở hộp thoại xác nhận xóa
  const handleDelete = (id) => {
    setDeleteId(id);
  };

  // Xác nhận xóa ghi chú
  const confirmDelete = async () => {
    if (deleteId === null) return;

    try {
      const newNotes = notesRef.current.filter(
        item => String(item.id) !== String(deleteId)
      );

      await updateNotes(newNotes);

      if (
        String(selectedNote?.id) === String(deleteId)
      ) {
        setSelectedNote(null);
        setIsEditing(false);
        editingRef.current = false;

        setDraft(null);
        draftRef.current = null;

        await clearDraft();
      }

      setDeleteId(null);

      Alert.alert(
        'Thành công',
        'Đã xóa ghi chú!'
      );
    } catch (error) {
      console.log('Lỗi xóa ghi chú:', error);

      Alert.alert(
        'Lỗi',
        'Không thể xóa ghi chú.'
      );
    }
  };

  // Đóng hộp thoại xóa
  const cancelDelete = () => {
    setDeleteId(null);
  };

  // Đánh dấu quan trọng
  const handleToggleImportant = async (id) => {
    const newNotes = notesRef.current.map(item =>
      String(item.id) === String(id)
        ? { ...item, important: !item.important }
        : item
    );

    try {
      await updateNotes(newNotes);
    } catch (error) {
      console.log('Lỗi cập nhật ghi chú:', error);
      Alert.alert('Lỗi', 'Không thể cập nhật ghi chú.');
    }
  };

  // Sao chép ghi chú
  const handleCopy = async (note) => {
    const text = `${note.title || ''}\n${note.content || ''}`;
    return await copyText(text);
  };

  // Đóng màn hình soạn thảo
  const handleClose = () => {
    Alert.alert(
      'Đóng ghi chú',
      'Bạn muốn xử lý bản nháp như thế nào?',
      [
        {
          text: 'Ở lại',
          style: 'cancel',
        },
        {
          text: 'Giữ bản nháp',
          onPress: () => {
            setSelectedNote(null);
            setIsEditing(false);
            editingRef.current = false;
          },
        },
        {
          text: 'Xóa bản nháp',
          style: 'destructive',
          onPress: async () => {
            try {
              await draftSaveQueue.current.catch(() => {});
              await clearDraft();

              setDraft(null);
              draftRef.current = null;

              setSelectedNote(null);
              setIsEditing(false);
              editingRef.current = false;
            } catch (error) {
              console.log('Lỗi xóa bản nháp:', error);
            }
          },
        },
      ]
    );
  };

  // Màn hình chờ
  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color="#222222"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

      {isEditing ? (
        <EditNoteScreen
          note={selectedNote}
          onSave={handleSave}
          onClose={handleClose}
          onDraftChange={handleDraftChange}
        />
      ) : (
        <HomeScreen
          notes={notes}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleImportant={handleToggleImportant}
          onCopy={handleCopy}
        />
      )}

      {/* HỘP THOẠI XÁC NHẬN XÓA */}
      <Modal
        visible={deleteId !== null}
        transparent={true}
        animationType="fade"
        onRequestClose={cancelDelete}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <View style={styles.deleteIcon}>
              <Text style={styles.deleteIconText}>!</Text>
            </View>

            <Text style={styles.modalTitle}>
              Xóa ghi chú?
            </Text>

            <Text style={styles.modalDescription}>
              Bạn có chắc chắn muốn xóa ghi chú này không?
              Hành động này không thể hoàn tác.
            </Text>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={cancelDelete}
                activeOpacity={0.7}
              >
                <Text style={styles.cancelText}>
                  Hủy
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={confirmDelete}
                activeOpacity={0.7}
              >
                <Text style={styles.deleteText}>
                  Xóa
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  modalBox: {
    width: '100%',
    maxWidth: 350,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 23,
    alignItems: 'center',
  },

  deleteIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FCE8E7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  deleteIconText: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#D9534F',
  },

  modalTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 10,
  },

  modalDescription: {
    fontSize: 14,
    color: '#777777',
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 23,
  },

  modalActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    gap: 12,
  },

  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#F1F1F1',
    alignItems: 'center',
  },

  cancelText: {
    color: '#333333',
    fontSize: 14,
    fontWeight: '600',
  },

  deleteButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#D9534F',
    alignItems: 'center',
  },

  deleteText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
