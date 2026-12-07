import React from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  useWindowDimensions
} from 'react-native';

import SanPham from './components/ProductCard';

export default function App() {
  const { width, height } = useWindowDimensions();

  const huong = width > height ? 'Ngang' : 'Dọc';

  let soCot = 1;

  if (width >= 600) {
    soCot = 2;
  }

  if (width >= 900) {
    soCot = 3;
  }

  const danhSach = [
    {
      id: '1',
      name: 'HADA LABO Sữa Rửa Mặt Ngừa Mụn Da Nhạy Cảm 80g',
      price: '120.000đ',
      image: 'https://product.hstatic.net/200000673127/product/hadalabo-sua-rua-mat-ngua-mun-myphamngan-1_9e9c917fc01745df925fa1151a13398e.jpg'
    },
    {
      id: '2',
      name: ' Kem Dưỡng Ẩm Phục Hồi MooGoo Chiết Xuất Đạm Sữa Thủy Phân Dành Cho Da Nhạy Cảm Da Tổn Thương',
      price: '180.000đ',
      image: 'https://cdn.hstatic.net/products/200000730595/moogoo_skinmilk_01_7f489642b13c41d493f944ec591775a2.jpg'
    },
    {
      id: '3',
      name: 'Son Kem Lì Merzy The First Velvet Tint (Ver Siren) #V6 Firenze Negron',
      price: '195.000đ',
      image: 'https://product.hstatic.net/200000960342/product/c95b10f274414420bfa6438edbf5cad4_ef04adee7a8b484593efd16bc2d44133_master.jpg'
    },
    {
      id: '4',
      name: 'Nước cân bằng da Caryophy 300ml (Caryophy Portulaca Toner)',
      price: '500.000đ',
      image: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mlyp7kpg1amb05.webp'
    },
    {
      id: '5',
      name: 'Kem Chống Nắng Dermablock SPF50+ PA++++ Giúp Chống Nắng Và Nâng Tone Cho Mọi Loại Da 35ml ',
      price: '209.000đ',
      image: 'https://down-vn.img.susercontent.com/file/vn-11134207-81ztc-mmzoar9yvvnl42.webp'
    },
    {
      id: '6',
      name: '[MỚI] Má Hồng Kem JUDYDOLL Blush Lotion Bóng nhẹ Bắt sáng Triệt sắc Che quầng thâm 5g ',
      price: '371.000đ',
      image: 'https://down-vn.img.susercontent.com/file/cn-11134207-820l4-mg7pgfty1jpk7b.webp'
    },
  ];

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.title}>PEACH STORE</Text>
        <Text style={styles.subtitle}>
          BEAUTY & SKINCARE
        </Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.infoTitle}>
          THÔNG TIN VÙNG HIỂN THỊ
        </Text>

        <Text>Chiều rộng: {Math.round(width)} dp</Text>
        <Text>Chiều cao: {Math.round(height)} dp</Text>
        <Text>Hướng màn hình: {huong}</Text>
        <Text>Số cột: {soCot}</Text>
      </View>

      <Text style={styles.heading}>
        SẢN PHẨM NỔI BẬT
      </Text>

      <FlatList
        key={soCot}
        data={danhSach}
        numColumns={soCot}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ width: `${100 / soCot}%`, padding: 7 }}>
            <SanPham item={item} />
          </View>
        )}
        contentContainerStyle={styles.list}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF4EC',
  },

  header: {
    backgroundColor: '#F2A47E',
    paddingTop: 45,
    paddingBottom: 24,
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
  },

  subtitle: {
    color: '#FFF9F5',
    marginTop: 6,
    fontSize: 14,
  },

  info: {
    backgroundColor: '#FFFFFF',
    margin: 14,
    padding: 16,
    borderRadius: 16,
    gap: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F9D8C5',
  },

  infoTitle: {
    color: '#C96D4C',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },

  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#A95438',
    marginHorizontal: 16,
    marginBottom: 8,
  },

  list: {
    paddingHorizontal: 5,
    paddingBottom: 20,
  },
});
