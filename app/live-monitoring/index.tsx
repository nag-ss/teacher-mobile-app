import React from 'react';
import { View, StyleSheet } from 'react-native';
import LiveMonitorHeader from '@/components/live-monitoring/LiveMonitorHeader';

const DashboardScreen = () => {
  return (
    <View style={styles.screen}>
      <LiveMonitorHeader />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E4E2DC',
    padding: 24,
  },
});

export default DashboardScreen;
