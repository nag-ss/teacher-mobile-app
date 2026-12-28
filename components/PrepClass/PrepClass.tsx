import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useSelector, useStore } from 'react-redux';
import PrepClassHeader from '@/components/PrepClass/PrepClassHeader';
import TheClass from '@/components/PrepClass/panels/TheClass';
import ReadyFooter from '@/components/PrepClass/panels/ReadyFooter';
import { type StaffRoomCardDemo } from '@/demoData/staffRoomDemoData';
import { findFirstUnpreped } from '@/store/prepStatusSlice';
import { type PrepLecture } from '@/store/prepClassSlice';

const PrepClass = () => {
  const route = useRoute<any>();
  const cards = useSelector(
    (state: any) => state.prepStatus.cards as StaffRoomCardDemo[],
  );
  const selectedClass =
    cards.find((card) => card.id === route.params?.classId) || cards[0];

  const classId = selectedClass?.id;
  const { chapterNumber, lectureNumber } = route.params ?? {};
  const store = useStore<any>();
  // Use the lecture that was opened, or else the first unprepared one.
  // Read once, so the list doesn't change when this lecture is marked ready.
  const lecture = useMemo<PrepLecture>(() => {
    if (chapterNumber != null && lectureNumber != null) {
      return { classId, chapterNumber, lectureNumber };
    }
    const plans = store.getState().prepStatus.plansByClassId;
    return { classId, ...findFirstUnpreped(plans[classId] ?? []) };
  }, [store, classId, chapterNumber, lectureNumber]);

  if (!selectedClass) return null;

  return (
    <View style={styles.screen}>
      <PrepClassHeader selected={selectedClass} />

      <View style={styles.content}>
        <TheClass {...lecture} />
        <View style={styles.rightCol}>
          <View style={styles.rightTop} />
          <ReadyFooter {...lecture} />
        </View>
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
  rightCol: {
    flex: 472,
    minWidth: 0,
    minHeight: 0,
    gap: 16,
  },
  rightTop: {
    flex: 1,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
});

export default PrepClass;
