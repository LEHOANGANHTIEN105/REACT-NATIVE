import React, { useState, useEffect, useCallback } from 'react';

import {
  View,
  Text,
  ActivityIndicator,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

// Database
import { initDatabase } from './database/db';

// Repository
import { getAllClasses } from './database/classRepository';

import {
  getAllStudents,
  getClassStatistics,
} from './database/studentRepository';

// Screens
import HomeScreen from './screens/HomeScreen';
import ClassScreen from './screens/ClassScreen';
import StudentScreen from './screens/StudentScreen';
import StudentFormScreen from './screens/StudentFormScreen';
import StatisticsScreen from './screens/StatisticsScreen';

// BẢNG MÀU MINIMAL GRAY
export const COLORS = {
  primary: '#52636A',
  primaryDark: '#3D4C52',
  secondary: '#E4E8E8',
  background: '#F5F7F7',
  white: '#FFFFFF',
  text: '#263238',
  gray: '#7D898D',
  lightGray: '#EEF1F1',
  border: '#DCE2E2',
  success: '#648778',
  danger: '#C56C6C',
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');

  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [statistics, setStatistics] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [formVisible, setFormVisible] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [refreshKey, setRefreshKey] = useState(0);

  // KIỂM TRA CÁC HÀM DATABASE
  const checkDatabaseFunctions = () => {
    const functions = {
      initDatabase,
      getAllClasses,
      getAllStudents,
      getClassStatistics,
    };

    console.log('===== DATABASE FUNCTION CHECK =====');

    Object.entries(functions).forEach(([name, fn]) => {
      console.log(name + ':', typeof fn);
    });

    if (typeof initDatabase !== 'function') {
      throw new Error(
        'Không tìm thấy hàm initDatabase trong database/db.js'
      );
    }

    if (typeof getAllClasses !== 'function') {
      throw new Error(
        'Không tìm thấy hàm getAllClasses trong classRepository.js'
      );
    }

    if (typeof getAllStudents !== 'function') {
      throw new Error(
        'Không tìm thấy hàm getAllStudents trong studentRepository.js'
      );
    }

    if (typeof getClassStatistics !== 'function') {
      throw new Error(
        'Không tìm thấy hàm getClassStatistics trong studentRepository.js'
      );
    }
  };

  // TẢI DỮ LIỆU
  const loadData = useCallback(async () => {
    try {
      console.log('Đang tải dữ liệu SQLite...');

      const [
        classData,
        studentData,
        statisticsData,
      ] = await Promise.all([
        getAllClasses(),
        getAllStudents(),
        getClassStatistics(),
      ]);

      setClasses(Array.isArray(classData) ? classData : []);
      setStudents(Array.isArray(studentData) ? studentData : []);
      setStatistics(
        Array.isArray(statisticsData) ? statisticsData : []
      );

      setRefreshKey(old => old + 1);

      console.log('Tải dữ liệu thành công!');
    } catch (err) {
      console.log('Load data error:', err);
      throw err;
    }
  }, []);

  // KHỞI TẠO ỨNG DỤNG
  const startApp = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      // Kiểm tra hàm trước khi chạy
      checkDatabaseFunctions();

      console.log('Đang khởi tạo SQLite...');

      await initDatabase();

      console.log('Khởi tạo SQLite thành công!');

      await loadData();

    } catch (err) {
      console.log('App initialization error:', err);

      setError(
        err?.message || String(err) || 'Không thể khởi tạo ứng dụng.'
      );

    } finally {
      setLoading(false);
    }
  }, [loadData]);

  useEffect(() => {
    startApp();
  }, [startApp]);

  // LÀM MỚI DỮ LIỆU
  const refreshData = async () => {
    try {
      await loadData();
    } catch (err) {
      console.log('Refresh data error:', err);
    }
  };

  // THÊM SINH VIÊN
  const handleAddStudent = () => {
    setSelectedStudent(null);
    setFormVisible(true);
  };

  // SỬA SINH VIÊN
  const handleEditStudent = student => {
    setSelectedStudent(student);
    setFormVisible(true);
  };

  // ĐÓNG FORM
  const handleCloseForm = () => {
    setFormVisible(false);
    setSelectedStudent(null);
  };

  // SAU KHI LƯU SINH VIÊN
  const handleStudentSaved = async () => {
    handleCloseForm();
    await refreshData();
  };

  // ĐIỀU HƯỚNG
  const navigate = screen => {
    setCurrentScreen(screen);
  };

  // MÀN HÌNH ĐANG TẢI
  if (loading) {
    return (
      <View style={styles.center}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={COLORS.background}
        />

        <View style={styles.loadingIcon}>
          <Text style={styles.loadingEmoji}>🎓</Text>
        </View>

        <Text style={styles.loadingTitle}>
          STUDENT MANAGEMENT
        </Text>

        <Text style={styles.loadingSubtitle}>
          Hệ thống quản lý sinh viên
        </Text>

        <ActivityIndicator
          size="large"
          color={COLORS.primary}
          style={styles.loadingIndicator}
        />

        <Text style={styles.loadingText}>
          Đang khởi tạo dữ liệu...
        </Text>
      </View>
    );
  }

  // MÀN HÌNH LỖI
  if (error) {
    return (
      <View style={styles.center}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={COLORS.background}
        />

        <View style={styles.errorIcon}>
          <Text style={styles.errorEmoji}>!</Text>
        </View>

        <Text style={styles.errorTitle}>
          Không thể mở ứng dụng
        </Text>

        <Text style={styles.errorText}>
          {error}
        </Text>

        <TouchableOpacity
          style={styles.retryButton}
          activeOpacity={0.8}
          onPress={startApp}
        >
          <Text style={styles.retryText}>
            Thử lại
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // GIAO DIỆN CHÍNH
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.background}
      />

      {/* TRANG CHỦ */}
      {currentScreen === 'home' && (
        <HomeScreen
          classes={classes}
          students={students}
          onNavigate={navigate}
        />
      )}

      {/* QUẢN LÝ LỚP HỌC */}
      {currentScreen === 'classes' && (
        <ClassScreen
          classes={classes}
          onRefresh={refreshData}
          onBack={() => navigate('home')}
        />
      )}

      {/* QUẢN LÝ SINH VIÊN */}
      {currentScreen === 'students' && (
        <StudentScreen
          classes={classes}
          onAdd={handleAddStudent}
          onEdit={handleEditStudent}
          refreshKey={refreshKey}
          onBack={() => navigate('home')}
        />
      )}

      {/* THỐNG KÊ */}
      {currentScreen === 'statistics' && (
        <StatisticsScreen
          statistics={statistics}
          onBack={() => navigate('home')}
        />
      )}

      {/* FORM THÊM / SỬA SINH VIÊN */}
      <StudentFormScreen
        visible={formVisible}
        student={selectedStudent}
        classes={classes}
        onClose={handleCloseForm}
        onSaved={handleStudentSaved}
      />
    </View>
  );
}

// STYLE
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  center: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },

  loadingIcon: {
    width: 82,
    height: 82,
    borderRadius: 24,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 22,
  },

  loadingEmoji: {
    fontSize: 36,
  },

  loadingTitle: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1,
    color: COLORS.text,
  },

  loadingSubtitle: {
    fontSize: 13,
    color: COLORS.gray,
    marginTop: 7,
  },

  loadingIndicator: {
    marginTop: 28,
  },

  loadingText: {
    color: COLORS.gray,
    fontSize: 13,
    marginTop: 14,
  },

  errorIcon: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: '#F5E9E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  errorEmoji: {
    color: COLORS.danger,
    fontSize: 38,
    fontWeight: '800',
  },

  errorTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 12,
    textAlign: 'center',
  },

  errorText: {
    color: COLORS.gray,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 12,
  },

  retryButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 36,
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 25,
    minWidth: 130,
    alignItems: 'center',
  },

  retryText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '800',
  },
});
