import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ClassDetail = () => (
  <View style={styles.screen}>
    <Text style={styles.text}>hi</Text>
  </View>
);

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E4E2DC',
    padding: 24,
  },
  text: {
    fontSize: 24,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
  },
});

export default ClassDetail;
