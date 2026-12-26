import React from 'react';
import { View, StyleSheet } from 'react-native';
import UnderstandingCard from './panels/UnderstandingCard';
import WeakestTopicsCard from './panels/WeakestTopicsCard';
import StudentsUnderstandingCard from './panels/StudentsUnderstandingCard';

const Analytics = () => (
  <View style={styles.container}>
    <View style={styles.leftBox}>
      <UnderstandingCard />
      <WeakestTopicsCard />
    </View>
    <StudentsUnderstandingCard />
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
    flex: 768,
    minWidth: 0,
    minHeight: 0,
    gap: 16,
  },
});

export default Analytics;
