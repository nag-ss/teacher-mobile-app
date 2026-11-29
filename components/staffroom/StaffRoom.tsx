import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import moment from 'moment';

const StaffRoom = () => {
  const dateLabel = `· ${moment().format('ddd D MMM')}`;

  return (
    <View style={styles.header}>
      <View style={styles.greetingWrap}>
        <View style={styles.greetingBox}>
          <Text style={styles.greetingText}>Staff Room</Text>
        </View>
        <View style={styles.subGreetingBox}>
          <Text style={styles.subGreetingText}>{dateLabel}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'stretch',
    marginBottom: 16,
  },
  greetingWrap: {
    flex: 1,
    height: 52,
    justifyContent: 'center',
  },
  greetingBox: {
    height: 32,
    justifyContent: 'center',
  },
  greetingText: {
    fontSize: 24,
    lineHeight: 32,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  subGreetingBox: {
    height: 16,
    justifyContent: 'center',
  },
  subGreetingText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#8A8880',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});

export default StaffRoom;
