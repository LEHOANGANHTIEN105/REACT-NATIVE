import React, { useState, useEffect, useRef } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
  AppState,
  ActivityIndicator,
  Linking,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';

import { COLORS } from './styles/theme';

import Header from './components/Header';

import HomeScreen from './screens/HomeScreen';
import HistoryScreen from './screens/HistoryScreen';

import {
  calculateDistance,
  formatDistance,
  formatDate,
} from './utils/distance';

import {
  loadHistory,
