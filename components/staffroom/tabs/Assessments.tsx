import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Assessments = () => (
  <View style={styles.container}>
    <Text style={styles.text}>hi</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  text: {
    fontSize: 24,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
  },
});

export default Assessments;
