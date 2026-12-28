import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import SvgLoader from '@/utils/SvgLoader';
import {
  getClassPlanForClass,
  getClassTodosForClass,
  isClassTime,
} from '@/demoData/overviewDemoData';
import type { StaffRoomCardDemo } from '@/demoData/staffRoomDemoData';
import { STAFF_ROOM_STATE_META } from '@/components/staffroom/StaffRoom';
import { selectLecture } from '@/store/prepStatusSlice';

type Props = {
  selected: StaffRoomCardDemo;
  chapterNumber?: number;
  lectureNumber?: number;
};

const PrepClassHeader = ({ selected, chapterNumber, lectureNumber }: Props) => {
  const navigation = useNavigation<any>();
  const lecture = useSelector(
    selectLecture(selected.id, chapterNumber, lectureNumber),
  );
  const statusMeta = STAFF_ROOM_STATE_META[lecture?.status ?? 'unpreped'];
  const prep = getClassTodosForClass(selected.id).find(
    (todo) => todo.kind === 'prep',
  );
  const parts = prep?.meta.split(' · ') ?? [];
  const time = parts.find(isClassTime);
  const title =
    parts.filter((part) => part !== time).join(' · ') || selected.topic;
  const pill = getClassPlanForClass(selected.id).topicLabel;
  const subtitle = [selected.classTitle, time || selected.scheduleLabel]
    .filter(Boolean)
    .join(' · ');

  const goBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('class-detail', { cardId: selected.id });
  };

  return (
    <View style={styles.header}>
      <Pressable style={styles.backBtn} onPress={goBack}>
        <SvgLoader
          svgFilePath="classDetailBackArrow"
          width={22}
          height={22}
          color="#1F1E1C"
        />
      </Pressable>

      <View style={styles.titleBlock}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          <View style={styles.pill}>
            <Text style={styles.pillText} numberOfLines={1}>
              {pill}
            </Text>
          </View>
        </View>
        <Text style={styles.subtitle} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>

      <View
        style={[
          styles.statusBadge,
          { backgroundColor: statusMeta.badgeBackground },
        ]}
      >
        <Text style={[styles.statusText, { color: statusMeta.badgeTextColor }]}>
          {statusMeta.statusLabel}
        </Text>
      </View>
    </View>
  );
};

export default PrepClassHeader;

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexShrink: 0,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  backBtn: {
    width: 48,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    flex: 1,
    height: 48,
    justifyContent: 'center',
    gap: 2,
  },
  titleRow: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    flexShrink: 1,
    fontSize: 24,
    lineHeight: 32,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  pill: {
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  statusBadge: {
    // Lines up with the topic pill in the title row
    alignSelf: 'flex-start',
    marginTop: 5,
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: '#8A8880',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});
