import React from 'react';
import { View, StyleSheet } from 'react-native';
import LiveMonitorHeader from '@/components/live-monitoring/LiveMonitorHeader';
import LiveClassBox from '@/components/live-monitoring/LiveClassBox';
import LiveDetailBox from '@/components/live-monitoring/LiveDetailBox';

const DashboardScreen = () => {
  return (
    <View style={styles.screen}>
      <LiveMonitorHeader />
      <View style={styles.content}>
        <LiveClassBox />
        <LiveDetailBox />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E4E2DC',
    padding: 24,
  },
  content: {
    flex: 1,
    minHeight: 0,
    flexDirection: 'row',
    gap: 16,
  },
});

export default DashboardScreen;
