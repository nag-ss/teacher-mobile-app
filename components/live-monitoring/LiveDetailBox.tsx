import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const LiveDetailBox = () => {
  return (
    <View style={styles.box}>
      <View style={styles.header}>
        <Text style={styles.title}>This class</Text>
        <Text style={styles.started}>Started 8:20</Text>
      </View>

      <View style={styles.emptyCard}>
        <Text style={styles.emptyTitle}>Nothing sent yet</Text>
        <Text style={styles.emptyBody}>
          Send attendance, a quiz, a Notebook Check or a document when you’re
          ready. What’s running shows here, then its results.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    flex: 472,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    paddingTop: 28,
  },
  header: {
    height: 32,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_600SemiBold',
    includeFontPadding: false,
  },
  started: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  emptyCard: {
    width: 431,
    height: 128,
    backgroundColor: '#F6F5F1',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  emptyBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});

export default LiveDetailBox;
