import React from 'react';
import { View, StyleSheet } from 'react-native';
import ClassSummary from '@/components/staffroom/tabs/Overview/panels/ClassSummary';

type Props = {
  classId: string;
};

const Overview = ({ classId }: Props) => (
  <View style={styles.container}>
    <View style={styles.leftBox}>
      <View style={styles.leftTop} />
      <View style={styles.leftBottom} />
    </View>
    <View style={styles.rightBox}>
      <ClassSummary classId={classId} />
      <View style={styles.rightBottom} />
    </View>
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
    flex: 676,
    minWidth: 0,
    minHeight: 0,
    gap: 16,
  },
  leftTop: {
    flex: 252,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
  leftBottom: {
    flex: 327,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
  rightBox: {
    flex: 472,
    minWidth: 0,
    minHeight: 0,
    gap: 16,
  },
  rightBottom: {
    flex: 403,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
});

export default Overview;
