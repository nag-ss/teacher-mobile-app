import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import moment from 'moment';

const StaffRoom = () => {
  const dateLabel = moment().format('ddd D MMM');

  return (
    <View style={styles.screen}>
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

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E4E2DC',
    padding: 24,
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  card: {
    width: 376,
    height: 280,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
  },
});

export default StaffRoom;
