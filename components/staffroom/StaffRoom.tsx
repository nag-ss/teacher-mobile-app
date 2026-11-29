import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import moment from 'moment';
import {
  DEMO_STAFF_ROOM_CARDS,
  STAFF_ROOM_STATE_META,
  type StaffRoomCardDemo,
} from '@/demoData/demoData';

const GRID_GAP = 22;
const COLUMNS = 3;

const StaffRoomCard = ({
  card,
  width,
}: {
  card: StaffRoomCardDemo;
  width: number;
}) => {
  const meta = STAFF_ROOM_STATE_META[card.state];
  const progress =
    card.total > 0
      ? Math.min(Math.max(card.completed / card.total, 0), 1)
      : 0;

  return (
    <View
      style={[
        styles.card,
        { width },
        card.state === 'live_now' && styles.cardLiveNow,
      ]}
    >
      <View style={styles.cardHeader}>
        <View style={styles.cardHeaderLeft}>
          <Text style={styles.classTitle}>{card.classTitle}</Text>
          <Text style={styles.studentCount}>{card.studentCountLabel}</Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: meta.badgeBackground },
          ]}
        >
          <Text style={[styles.statusText, { color: meta.badgeTextColor }]}>
            {meta.statusLabel}
          </Text>
        </View>
      </View>

      <View style={styles.scheduleBlock}>
        <Text style={styles.nextLabel}>
          {card.state === 'live_now' ? 'NOW' : 'NEXT'}
        </Text>
        <Text style={styles.scheduleLabel}>{card.scheduleLabel}</Text>
        <Text style={styles.lectureTitle}>{card.lectureTitle}</Text>
      </View>

      <View style={styles.progressBlock}>
        <View style={styles.progressLabelRow}>
          <Text style={styles.progressLabel}>{card.topic}</Text>
          <Text style={styles.progressLabel}>
            {card.completed} of {card.total}
          </Text>
        </View>
        <View style={styles.progressTrack}>
          <View
            style={[styles.progressFill, { width: `${progress * 100}%` }]}
          />
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.ctaButton,
          pressed && styles.ctaButtonPressed,
        ]}
        onPress={() => {}}
      >
        {({ pressed }) => (
          <Text
            style={[styles.ctaText, pressed && styles.ctaTextPressed]}
          >
            {meta.ctaLabel}
          </Text>
        )}
      </Pressable>
    </View>
  );
};

const StaffRoom = () => {
  const dateLabel = moment().format('ddd D MMM');
  const [gridWidth, setGridWidth] = useState(0);
  const cardWidth =
    gridWidth > 0
      ? (gridWidth - GRID_GAP * (COLUMNS - 1)) / COLUMNS
      : 0;

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Staff Room</Text>
        <Text style={styles.subtitle}>{dateLabel}</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={styles.grid}
          onLayout={(e) => setGridWidth(e.nativeEvent.layout.width)}
        >
          {cardWidth > 0 &&
            DEMO_STAFF_ROOM_CARDS.map((card) => (
              <StaffRoomCard key={card.id} card={card} width={cardWidth} />
            ))}
        </View>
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
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    lineHeight: 32,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  subtitle: {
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GRID_GAP,
  },
  card: {
    height: 280,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    paddingHorizontal: 20,
    paddingTop: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  cardLiveNow: {
    borderColor: '#1F1E1C',
  },
  cardHeader: {
    height: 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardHeaderLeft: {
    flex: 1,
    marginRight: 8,
  },
  classTitle: {
    fontSize: 20,
    lineHeight: 28,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  studentCount: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  statusBadge: {
    width: 96,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  statusText: {
    fontSize: 10,
    lineHeight: 14,
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
    textAlign: 'center',
  },
  scheduleBlock: {
    height: 80,
    justifyContent: 'flex-end',
  },
  nextLabel: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  scheduleLabel: {
    fontSize: 16,
    lineHeight: 28,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  lectureTitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  progressBlock: {
    height: 44,
    justifyContent: 'flex-end',
  },
  progressLabelRow: {
    height: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressLabel: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E4E1D9',
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1F1E1C',
  },
  ctaButton: {
    alignSelf: 'flex-end',
    minWidth: 104,
    height: 40,
    marginTop: 24,
    paddingHorizontal: 10,
    backgroundColor: '#1F1E1C',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaButtonPressed: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#1F1E1C',
  },
  ctaText: {
    fontSize: 12,
    lineHeight: 17,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  ctaTextPressed: {
    color: '#1F1E1C',
  },
});

export default StaffRoom;
