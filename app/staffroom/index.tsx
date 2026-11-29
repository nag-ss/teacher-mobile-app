import React from 'react';
import { View, StyleSheet } from 'react-native';
import StaffRoom from '../../components/staffroom/StaffRoom';

const Classes = () => {
  return (
    <View style={styles.container}>
      <StaffRoom />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E4E2DC',
    padding: 24,
  },
});

export default Classes;
