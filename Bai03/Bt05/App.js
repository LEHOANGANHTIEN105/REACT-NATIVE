import React from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';

import Header from './components/Header';
import AppStatusCard from './components/AppStatusCard';
import NetworkStatusCard from './components/NetworkStatusCard';
import ActivityHistory from './components/ActivityHistory';

import useAppMonitor from './hooks/useAppMonitor';

export default function App() {
  const {
    appStatus,
    network,
    history,
    isOnline,
    connectionName,
  } = useAppMonitor();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F5F5F5"
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Header />

        {/* Trạng thái ứng dụng */}
        <AppStatusCard status={appStatus} />

        {/* Trạng thái mạng */}
        <NetworkStatusCard
          network={network}
          isOnline={isOnline}
          connectionName={connectionName}
        />

        {/* Lịch sử hoạt động */}
        <ActivityHistory history={history} />

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerLine} />

          <Text style={styles.footerText}>
            MADE WITH LOVE BY ANH TIÊN
          </Text>

          <Text style={styles.footerSub}>
            Activity Monitor App • React Native
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  footer: {
    alignItems: 'center',
    marginTop: 5,
    marginBottom: 15,
  },
  footerLine: {
    width: 45,
    height: 3,
    backgroundColor: '#111111',
    borderRadius: 5,
    marginBottom: 15,
  },
  footerText: {
    color: '#111111',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  footerSub: {
    color: '#999999',
    fontSize: 11,
    marginTop: 7,
  },
});
