import React from 'react';
import { View, StyleSheet } from 'react-native';

const Plan = () => (
  <View style={styles.container}>
    <View style={styles.leftBox} />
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
    flex: 452,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
  rightBox: {
    flex: 696,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
});

export default Plan;
