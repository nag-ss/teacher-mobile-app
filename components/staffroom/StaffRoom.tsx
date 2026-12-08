import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import moment from 'moment';
import { useNavigation } from '@react-navigation/native';
import {
  type StaffRoomCardDemo,
  type StaffRoomCardState,
} from '@/demoData/staffRoomDemoData';
import { useSelector } from 'react-redux';

export const STAFF_ROOM_STATE_META: Record<
  StaffRoomCardState,
  {
    statusLabel: string;
    badgeBackground: string;
    badgeTextColor: string;
  }
> = {
  unpreped: {
    statusLabel: 'Unpreped',
    badgeBackground: '#FBF2DF',
    badgeTextColor: '#87590A',
  },
  preped: {
    statusLabel: 'Preped',
    badgeBackground: '#E8F0FC',
    badgeTextColor: '#1E4FA6',
  },
  live_now: {
    statusLabel: 'Live now',
    badgeBackground: '#1F1E1C',
    badgeTextColor: '#FFFFFF',
  },
  reflect: {
    statusLabel: 'Reflect',
    badgeBackground: '#FBF2DF',
    badgeTextColor: '#87590A',
  },
  check_again: {
    statusLabel: 'Check again',
    badgeBackground: '#FBF2DF',
    badgeTextColor: '#87590A',
  },
};

const CARD_WIDTH = 376;
const CARD_HEIGHT = 196;
const COLUMNS = 3;
const CARD_GAP = 16;

const StaffRoomCard = ({
  card,
  onPress,
}: {
  card: StaffRoomCardDemo;
  onPress: () => void;
}) => {
  const meta = STAFF_ROOM_STATE_META[card.state];

  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, card.state === 'live_now' && styles.cardLive]}
    >
      <View style={styles.cardBody}>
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
          <Text style={styles.scheduleLabel}>{card.scheduleLabel}</Text>
          <Text style={styles.lectureTitle}>{card.lectureTitle}</Text>
        </View>

        <View style={styles.progressBlock}>
          <View style={styles.progressLabelRow}>
            <Text style={styles.progressLabel} numberOfLines={1}>
              {card.topic}
            </Text>
            <Text style={styles.progressLabel} numberOfLines={1}>
              {card.completed} of {card.total}
            </Text>
          </View>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${(card.completed / card.total) * 100}%` },
              ]}
            />
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const StaffRoom = () => {
  const navigation = useNavigation<any>();
  const cards = useSelector(
    (state: any) => state.prepStatus.cards as StaffRoomCardDemo[],
  );

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Staff Room</Text>
        <Text style={styles.subtitle}>{moment().format('ddd D MMM')}</Text>
      </View>

      <FlatList
        data={cards}
        numColumns={COLUMNS}
        keyExtractor={(item) => item.id}
        style={styles.grid}
        contentContainerStyle={styles.gridContent}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.cardSlot}>
            <StaffRoomCard
              card={item}
              onPress={() =>
                navigation.navigate('class-detail', { cardId: item.id })
              }
            />
          </View>
        )}
      />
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
    justifyContent: 'flex-start',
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
  grid: {
    flex: 1,
  },
  gridContent: {
    gap: CARD_GAP,
  },
  row: {
    gap: CARD_GAP,
  },
  cardSlot: {
    width: CARD_WIDTH,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
  },
  cardLive: {
    borderWidth: 2,
    borderColor: '#1F1E1C',
  },
  cardBody: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },
  cardHeader: {
    height: 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardHeaderLeft: {
    flex: 1,
    height: 48,
    marginRight: 8,
    justifyContent: 'space-between',
  },
  classTitle: {
    fontSize: 20,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  studentCount: {
    fontSize: 14,
    lineHeight: 14,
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
    height: 60,
    justifyContent: 'flex-end',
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
    height: 48,
    justifyContent: 'flex-end',
  },
  progressLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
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
});

export default StaffRoom;
