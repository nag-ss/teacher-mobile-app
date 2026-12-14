import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const QuizView = () => (
  <View style={styles.screen}>
    <Text style={styles.text}>hi</Text>
  </View>
);

export default QuizView;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E4E2DC',
    padding: 24,
  },
  text: {
    fontSize: 16,
    color: '#1F1E1C',
  },
});
