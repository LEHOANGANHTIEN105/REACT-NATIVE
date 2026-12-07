import React, { useState } from 'react';
import {
  View, Keyboard
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

import Header from './components/Header';
import InputSection from './components/InputSection';
import ActionButton from './components/ActionButton';
import ResultSection from './components/ResultSection';
import NotificationModal from './components/NotificationModal';

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState('');
  const [thongBao, setThongBao] = useState('');
  const [copiedText, setCopiedText] = useState('');

  const baoLoi = (noidung) => {
    setThongBao(noidung);
  };

  const saoChep = async () => {
    if (text.trim() === '') {
      baoLoi('Vui lòng nhập nội dung!');
      return;
    }

    setCopiedText(text);

    try {
      await Clipboard.setStringAsync(text);
    } catch (error) {
      // Lưu nội dung trong ứng dụng
    }

    Keyboard.dismiss();
    baoLoi('Đã sao chép thành công!');
  };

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

  const xoa = () => {
    setText('');
    setResult('');
    setCopiedText('');
    Keyboard.dismiss();
    baoLoi('Đã xóa nội dung thành công!');
  };

  return (
    <View style={{
      flex: 1,
      padding: 20,
      paddingTop: 50,
      backgroundColor: 'white'
    }}>

      <Header />

      <InputSection
        text={text}
        setText={setText}
      />

      <ActionButton
        title="Sao chép"
        color="#2563EB"
        onPress={saoChep}
      />

      <ActionButton
        title="Dán"
        color="#16A34A"
        onPress={dan}
      />

      <ActionButton
        title="Xóa"
        color="#EF4444"
        onPress={xoa}
      />

      <ResultSection result={result} />

      <NotificationModal
        thongBao={thongBao}
        dongThongBao={() => setThongBao('')}
      />

    </View>
  );
}
