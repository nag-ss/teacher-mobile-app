import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Assessments = () => (
  <View style={styles.container}>
    <View style={styles.headerBox}>
      <View style={styles.box}>
        <View style={styles.labelBox}>
          <Text style={styles.labelText}>QUIZ AVERAGE · FACTORISATION</Text>
        </View>
        <View style={styles.valueBox}>
          <Text style={styles.valueText}>68%</Text>
        </View>
      </View>
      <View style={styles.insightBox}>
        <Text style={styles.insightText}>
          Falling across lectures 1–4 · lecture 4 (signs) was the lowest
        </Text>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 0,
  },
  headerBox: {
    height: 96,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 40,
  },
  box: {
    height: 58,
    gap: 6,
  },
  labelBox: {
    height: 16,
    justifyContent: 'center',
  },
  labelText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  valueBox: {
    height: 36,
    justifyContent: 'center',
  },
  valueText: {
    fontSize: 28,
    lineHeight: 28,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  insightBox: {
    height: 20,
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
  },
  insightText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});

export default Assessments;
