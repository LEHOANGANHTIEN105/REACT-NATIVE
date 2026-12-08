import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  StatusBar,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import Header from './components/Header';
import ProfileSection from './components/ProfileSection';
import SettingItem from './components/SettingItem';
import ResetModal from './components/ResetModal';

import {
  saveSettings,
  loadSettings,
} from './storage/settingsStorage';

import {
  LIGHT,
  DARK,
  DEFAULT_SETTINGS,
} from './styles/theme';

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  const [loading, setLoading] = useState(true);
  const [resetVisible, setResetVisible] = useState(false);

  // Khôi phục dữ liệu khi mở ứng dụng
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

  // Tự động lưu mỗi khi cấu hình thay đổi
  useEffect(() => {
    if (!loading) {
      saveSettings(settings);
    }
  }, [settings, loading]);

  const updateSetting = (key, value) => {
    setSettings(previous => ({
      ...previous,
      [key]: value,
    }));
  };

  // Chọn ngôn ngữ
  const chooseLanguage = () => {
    Alert.alert(
      'Chọn ngôn ngữ',
      'Vui lòng chọn ngôn ngữ sử dụng',
      [
        {
          text: 'Tiếng Việt',
          onPress: () => updateSetting('language', 'Tiếng Việt'),
        },
        {
          text: 'English',
          onPress: () => updateSetting('language', 'English'),
        },
        {
          text: 'Hủy',
          style: 'cancel',
        },
      ]
    );
  };

  // Chọn cỡ chữ
  const chooseFontSize  = () => {
    Alert.alert(
      'Cỡ chữ',
      'Chọn kích thước chữ mong muốn',
      [
        {
          text: 'Nhỏ',
          onPress: () => updateSetting('fontSize', 'Nhỏ'),
        },
        {
          text: 'Vừa',
          onPress: () => updateSetting('fontSize', 'Vừa'),
        },
        {
          text: 'Lớn',
          onPress: () => updateSetting('fontSize', 'Lớn'),
        },
        {
          text: 'Hủy',
          style: 'cancel',
        },
      ]
    );
  };

  // Khôi phục cài đặt mặc định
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

  const colors = settings.darkMode ? DARK : LIGHT;

  const fontSize = {
    Nhỏ: 13,
    Vừa: 15,
    Lớn: 18,
  }[settings.fontSize] || 15;

  if (loading) {
    return (
      <View style={[styles.loading, { backgroundColor: LIGHT.background }]}>
        <ActivityIndicator size="large" color={LIGHT.primary} />
        <Text style={{ color: LIGHT.text, marginTop: 12 }}>
          Đang tải cài đặt...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={settings.darkMode ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Header colors={colors} />

        {/* Thông tin cá nhân */}
        <ProfileSection
          colors={colors}
          name={settings.name}
          email={settings.email}
          setName={(value) => updateSetting('name', value)}
          setEmail={(value) => updateSetting('email', value)}
          fontSize={fontSize}
        />

        {/* Tùy chỉnh ứng dụng */}
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            <Ionicons name="options-outline" size={19} color={colors.primary} />
            {'  '}Tùy chỉnh ứng dụng
          </Text>

          <SettingItem
            icon="language-outline"
            title="Ngôn ngữ"
            value={settings.language}
            colors={colors}
            onPress={chooseLanguage}
            fontSize={fontSize}
          />

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <SettingItem
            icon="text-outline"
            title="Cỡ chữ"
            value={settings.fontSize}
            colors={colors}
            onPress={chooseFontSize}
            fontSize={fontSize}
          />
        </View>

        {/* Giao diện và thông báo */}
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            <Ionicons name="color-palette-outline" size={19} color={colors.primary} />
            {'  '}Giao diện & thông báo
          </Text>

          <View style={styles.settingRow}>
            <View style={styles.left}>
              <View style={[styles.iconBox, { backgroundColor: colors.input }]}>
                <Ionicons
                  name={settings.darkMode ? 'moon-outline' : 'sunny-outline'}
                  size={21}
                  color={colors.primary}
                />
              </View>

              <View>
                <Text style={[styles.settingTitle, { color: colors.text }]}>
                  Chế độ tối
                </Text>
                <Text style={[styles.description, { color: colors.subText }]}>
                  {settings.darkMode ? 'Giao diện tối' : 'Giao diện sáng'}
                </Text>
              </View>
            </View>

            <Switch
              value={settings.darkMode}
              onValueChange={(value) => updateSetting('darkMode', value)}
              trackColor={{
                false: colors.border,
                true: colors.secondary,
              }}
              thumbColor={settings.darkMode ? colors.primary : '#FFFFFF'}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.settingRow}>
            <View style={styles.left}>
              <View style={[styles.iconBox, { backgroundColor: colors.input }]}>
                <Ionicons
                  name="notifications-outline"
                  size={21}
                  color={colors.primary}
                />
              </View>

              <View>
                <Text style={[styles.settingTitle, { color: colors.text }]}>
                  Thông báo
                </Text>
                <Text style={[styles.description, { color: colors.subText }]}>
                  {settings.notifications ? 'Đang bật thông báo' : 'Đang tắt thông báo'}
                </Text>
              </View>
            </View>

            <Switch
              value={settings.notifications}
              onValueChange={(value) => updateSetting('notifications', value)}
              trackColor={{
                false: colors.border,
                true: colors.secondary,
              }}
              thumbColor={settings.notifications ? colors.primary : '#FFFFFF'}
            />
          </View>
        </View>

        {/* Khôi phục mặc định */}
        <TouchableOpacity
          style={[styles.resetButton, { borderColor: colors.primary }]}
          onPress={() => setResetVisible(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="refresh-outline" size={20} color={colors.primary} />
          <Text style={[styles.resetText, { color: colors.primary }]}>
            Khôi phục cài đặt mặc định
          </Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Ionicons name="flower-outline" size={17} color={colors.primary} />
        </View>

      </ScrollView>

      {/* Hộp thoại xác nhận */}
      <ResetModal
        visible={resetVisible}
        colors={colors}
        onCancel={() => setResetVisible(false)}
        onConfirm={resetSettings}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 35,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  card: {
    padding: 17,
    borderRadius: 20,
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 13,
  },

  divider: {
    height: 1,
    marginVertical: 5,
    marginLeft: 54,
  },

  settingRow: {
    minHeight: 65,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  settingTitle: {
    fontSize: 14,
    fontWeight: '700',
  },

  description: {
    fontSize: 12,
    marginTop: 4,
  },

  resetButton: {
    height: 52,
    borderRadius: 15,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 3,
  },

  resetText: {
    fontSize: 14,
    fontWeight: '700',
  },

  footer: {
    alignItems: 'center',
    marginTop: 25,
    gap: 7,
  },
});
