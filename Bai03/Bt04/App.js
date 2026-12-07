
import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, ScrollView, Alert
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import InputField from './components/InputField';
import InterestSelector from './components/InterestSelector';
import ProfileCard from './components/ProfileCard';
import ConfirmModal from './components/ConfirmModal';
import NotificationModal from './components/NotificationModal';

const KEY = 'ho_so_sinh_vien';

export default function App() {
  const [maSV, setMaSV] = useState('');
  const [hoTen, setHoTen] = useState('');
  const [lop, setLop] = useState('');
  const [email, setEmail] = useState('');
  const [soThich, setSoThich] = useState([]);

  const [daLuu, setDaLuu] = useState(false);
  const [hienXacNhan, setHienXacNhan] = useState(false);

  const [hienThongBao, setHienThongBao] = useState(false);
  const [noiDungThongBao, setNoiDungThongBao] = useState('');

  // Đọc dữ liệu khi mở ứng dụng
  useEffect(() => {
    docDuLieu();
  }, []);

  const docDuLieu = async () => {
    try {
      const data = await AsyncStorage.getItem(KEY);

      if (data) {
        const sv = JSON.parse(data);

        setMaSV(sv.maSV || '');
        setHoTen(sv.hoTen || '');
        setLop(sv.lop || '');
        setEmail(sv.email || '');
        setSoThich(Array.isArray(sv.soThich) ? sv.soThich : []);

        setDaLuu(true);
      }
    } catch (error) {
      Alert.alert('Thông báo', 'Không thể đọc dữ liệu!');
    }
  };

  // Hiển thị thông báo riêng
  const hienThiThongBao = (message) => {
    setNoiDungThongBao(message);
    setHienThongBao(true);
  };

  // Kiểm tra và lưu hồ sơ
  const luuDuLieu = async () => {
    if (!maSV.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập mã sinh viên!');
      return;
    }

    if (!hoTen.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập họ và tên!');
      return;
    }

    if (!lop.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập lớp!');
      return;
    }

    if (!email.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập email!');
      return;
    }

    const emailHopLe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailHopLe.test(email.trim())) {
      Alert.alert('Thông báo', 'Email không đúng định dạng!');
      return;
    }

    if (soThich.length === 0) {
      Alert.alert('Thông báo', 'Vui lòng chọn ít nhất một sở thích!');
      return;
    }

    const sinhVien = {
      maSV: maSV.trim(),
      hoTen: hoTen.trim(),
      lop: lop.trim(),
      email: email.trim(),
      soThich
    };

    try {
      await AsyncStorage.setItem(KEY, JSON.stringify(sinhVien));

      setDaLuu(true);
      hienThiThongBao('Hồ sơ đã được lưu!');
    } catch (error) {
      hienThiThongBao('Không thể lưu hồ sơ!');
    }
  };

  // Xóa hồ sơ
  const xacNhanXoa = async () => {
    try {
      await AsyncStorage.removeItem(KEY);

      setMaSV('');
      setHoTen('');
      setLop('');
      setEmail('');
      setSoThich([]);

      setDaLuu(false);
      setHienXacNhan(false);

      hienThiThongBao('Đã xóa hồ sơ thành công!');
    } catch (error) {
      setHienXacNhan(false);
      hienThiThongBao('Không thể xóa hồ sơ!');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Tiêu đề */}
        <Text style={styles.title}>HỒ SƠ SINH VIÊN</Text>

        <Text style={styles.subtitle}>
          Quản lý thông tin cá nhân của bạn
        </Text>

        {/* Form nhập thông tin */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Thông tin cá nhân
          </Text>

          <InputField
            label="Mã sinh viên *"
            value={maSV}
            onChangeText={setMaSV}
            placeholder="Nhập mã sinh viên"
          />

          <InputField
            label="Họ và tên *"
            value={hoTen}
            onChangeText={setHoTen}
            placeholder="Nhập họ và tên"
          />

          <InputField
            label="Lớp *"
            value={lop}
            onChangeText={setLop}
            placeholder="Nhập lớp"
          />

          <InputField
            label="Email *"
            value={email}
            onChangeText={setEmail}
            placeholder="Nhập địa chỉ email"
            keyboardType="email-address"
          />

          {/* Chọn sở thích */}
          <InterestSelector
            selected={soThich}
            onChange={setSoThich}
          />

          {/* Nút lưu và cập nhật */}
          <TouchableOpacity
            style={styles.saveButton}
            onPress={luuDuLieu}
          >
            <Text style={styles.buttonText}>
              {daLuu ? 'Cập nhật hồ sơ' : 'Lưu hồ sơ'}
            </Text>
          </TouchableOpacity>

          {/* Nút xóa */}
          {daLuu && (
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => setHienXacNhan(true)}
            >
              <Text style={styles.deleteText}>
                Xóa hồ sơ
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Hiển thị hồ sơ đã lưu */}
        {daLuu && (
          <ProfileCard
            sinhVien={{
              maSV,
              hoTen,
              lop,
              email,
              soThich
            }}
          />
        )}

        <Text style={styles.footer}>
          Made with love by Anh Tiên
        </Text>
      </ScrollView>

      {/* Modal xác nhận xóa */}
      <ConfirmModal
        visible={hienXacNhan}
        onCancel={() => setHienXacNhan(false)}
        onConfirm={xacNhanXoa}
      />

      {/* Modal thông báo lưu */}
      <NotificationModal
        visible={hienThongBao}
        message={noiDungThongBao}
        onClose={() => setHienThongBao(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F7',
  },

  content: {
    padding: 20,
    paddingTop: 45,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#C65D82',
    textAlign: 'center',
  },

  subtitle: {
    color: '#999',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 22,
  },

  card: {
    backgroundColor: '#FFF',
    padding: 18,
    borderRadius: 16,
    marginBottom: 18,
    elevation: 2,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#C65D82',
    marginBottom: 16,
  },

  saveButton: {
    backgroundColor: '#D9789B',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 15,
  },

  deleteButton: {
    borderWidth: 1,
    borderColor: '#E9A5A5',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  deleteText: {
    color: '#D66B6B',
    fontWeight: 'bold',
  },

  footer: {
    textAlign: 'center',
    color: '#C58BA0',
    marginVertical: 15,
    fontSize: 12,
  },
});
