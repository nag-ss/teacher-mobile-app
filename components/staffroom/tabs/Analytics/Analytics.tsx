import React from 'react';
import { View, StyleSheet } from 'react-native';
import UnderstandingCard from '@/components/staffroom/tabs/Analytics/panels/UnderstandingCard';

const Analytics = () => (
  <View style={styles.container}>
    <View style={styles.leftBox}>
      <UnderstandingCard />
      <View style={styles.leftBottom} />
    </View>
    <View style={styles.rightBox} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 0,
    flexDirection: 'row',
    gap: 16,
  },
  leftBox: {
    flex: 676,
    minWidth: 0,
    minHeight: 0,
    gap: 16,
  },
  leftBottom: {
    flex: 1,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
  rightBox: {
    flex: 384,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
});

export default Analytics;
