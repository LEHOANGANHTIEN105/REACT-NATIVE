import React, { useState } from 'react';
import {
  View, Text, Button, StyleSheet, Modal
} from 'react-native';

export default function App() {
  const [ketQua, setKetQua] = useState('Chưa có thao tác nào');
  const [luuModal, setLuuModal] = useState(false);
  const [hienThi, setHienThi] = useState(false);
  const [thoatModal, setThoatModal] = useState(false);

  // Lưu thông tin
  const luu = () => {
    setLuuModal(true);
  };

  // Xóa dữ liệu
  const xoa = () => {
    setHienThi(true);
  };

  // Thoát
  const thoat = () => {
    setThoatModal(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>QUẢN LÝ THÔNG TIN</Text>

      <View style={styles.button}>
        <Button title="Lưu thông tin" onPress={luu} />
      </View>

      <View style={styles.button}>
        <Button title="Xóa dữ liệu" color="red" onPress={xoa} />
      </View>

      <View style={styles.button}>
        <Button title="Thoát" color="gray" onPress={thoat} />
      </View>

      <Text style={styles.result}>Kết quả: {ketQua}</Text>

      {/* Hộp thoại lưu */}
      <Modal visible={luuModal} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Thông báo</Text>
            <Text>Lưu thông tin thành công!</Text>

            <View style={styles.row}>
              <Button
                title="OK"
                onPress={() => {
                  setLuuModal(false);
                  setKetQua('Đã lưu thông tin thành công');
                }}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/* Hộp thoại xóa */}
      <Modal visible={hienThi} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Xác nhận xóa</Text>
            <Text>Bạn có chắc chắn muốn xóa dữ liệu không?</Text>

            <View style={styles.row}>
              <Button
                title="Đồng ý"
                onPress={() => {
                  setHienThi(false);
                  setKetQua('Bạn đã đồng ý xóa dữ liệu');
                }}
              />

              <Button
                title="Hủy bỏ"
                color="gray"
                onPress={() => {
                  setHienThi(false);
                  setKetQua('Bạn đã hủy xóa dữ liệu');
                }}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/* Hộp thoại thoát */}
      <Modal visible={thoatModal} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Xác nhận thoát</Text>
            <Text>Bạn có muốn kết thúc phiên làm việc?</Text>

            <View style={styles.row}>
              <Button
                title="Đồng ý"
                onPress={() => {
                  setThoatModal(false);
                  setKetQua('Đã xác nhận kết thúc phiên làm việc');
                }}
              />

              <Button
                title="Hủy bỏ"
                color="gray"
                onPress={() => {
                  setThoatModal(false);
                  setKetQua('Đã hủy thao tác thoát');
                }}
              />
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
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#F5F5F5'
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30
  },
  button: {
    marginBottom: 15
  },
  result: {
    marginTop: 20,
    fontSize: 16,
    textAlign: 'center',
    color: 'blue'
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  dialog: {
    width: '85%',
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 12
  },
  dialogTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 25
  }
});
