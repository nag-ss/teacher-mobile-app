import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import PrepClassHeader from '@/components/PrepClass/PrepClassHeader';
import TheClass from '@/components/PrepClass/panels/TheClass';
import ReadyFooter from '@/components/PrepClass/panels/ReadyFooter';
import { type StaffRoomCardDemo } from '@/demoData/staffRoomDemoData';

const PrepClass = () => {
  const route = useRoute<any>();
  const cards = useSelector(
    (state: any) => state.prepStatus.cards as StaffRoomCardDemo[],
  );
  const selectedClass =
    cards.find((card) => card.id === route.params?.classId) || cards[0];

  if (!selectedClass) return null;

  const lecture = {
    classId: selectedClass.id,
    chapterNumber: route.params?.chapterNumber,
    lectureNumber: route.params?.lectureNumber,
  };

  return (
    <View style={styles.screen}>
      <PrepClassHeader
        selected={selectedClass}
        chapterNumber={lecture.chapterNumber}
        lectureNumber={lecture.lectureNumber}
      />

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
