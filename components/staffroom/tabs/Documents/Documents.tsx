import React from 'react';
import { View, StyleSheet } from 'react-native';

const Documents = () => <View style={styles.panel} />;

const styles = StyleSheet.create({
  panel: {
    flex: 1,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
});

export default Documents;
