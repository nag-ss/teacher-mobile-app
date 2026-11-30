import React from 'react';
import { View, StyleSheet } from 'react-native';

const ClassDetail = () => (
  <View style={styles.screen}>
    <View style={styles.header}>
      <View style={styles.innerBox}>
        <View style={styles.iconBox} />
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E4E2DC',
    padding: 24,
  },
  header: {
    height: 56,
    marginBottom: 16,
    justifyContent: 'center',
  },
  innerBox: {
    width: 386,
    height: 48,
  },
  iconBox: {
    width: 48,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
  },
});

export default ClassDetail;
