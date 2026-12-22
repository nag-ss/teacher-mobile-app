import React from 'react';
import { View, StyleSheet } from 'react-native';
import UnderstandingCard from './panels/UnderstandingCard';
import ChaptersGapsCard from './panels/ChaptersGapsCard';

const Analytics = () => (
  <View style={styles.container}>
    <View style={styles.leftBox}>
      <UnderstandingCard />
      <ChaptersGapsCard />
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
    flex: 768,
    minWidth: 0,
    minHeight: 0,
    gap: 16,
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
