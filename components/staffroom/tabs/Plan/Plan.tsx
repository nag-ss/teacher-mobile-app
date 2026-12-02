import React from 'react';
import { View, StyleSheet } from 'react-native';
import ChaptersList from '@/components/staffroom/tabs/Plan/tabs/ChaptersList';
import LecturesList from '@/components/staffroom/tabs/Plan/tabs/LecturesList';

const Plan = () => (
  <View style={styles.container}>
    <ChaptersList />
    <LecturesList />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 0,
    flexDirection: 'row',
    gap: 16,
  },
});

export default Plan;
