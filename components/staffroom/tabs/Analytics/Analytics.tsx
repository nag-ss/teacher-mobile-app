import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import UnderstandingCard from './panels/UnderstandingCard';
import WeakestTopicsCard from './panels/WeakestTopicsCard';
import StudentsUnderstandingCard from './panels/StudentsUnderstandingCard';
import { ANALYTICS_CHAPTERS } from '@/demoData/analyticsDemoData';
import { DEMO_STAFF_ROOM_CARDS } from '@/demoData/staffRoomDemoData';

type Props = {
  classId: string;
};

const getCurrentChapter = (topic: string) => {
  const match = ANALYTICS_CHAPTERS.find((chapter) => chapter.name === topic);
  if (match?.lectures.length) return match.name;
  return (
    ANALYTICS_CHAPTERS.find((chapter) => chapter.lectures.length)?.name ??
    ANALYTICS_CHAPTERS[0].name
  );
};

const Analytics = ({ classId }: Props) => {
  const currentClass =
    DEMO_STAFF_ROOM_CARDS.find((card) => card.id === classId) ??
    DEMO_STAFF_ROOM_CARDS[0];
  const currentChapter = getCurrentChapter(currentClass.topic);

  const [selectedChapter, setSelectedChapter] = useState(currentChapter);
  const [selectedLecture, setSelectedLecture] = useState<number | null>(null);

  useEffect(() => {
    setSelectedChapter(currentChapter);
    setSelectedLecture(null);
  }, [classId, currentChapter]);

  const selectChapter = (chapterName: string) => {
    const chapter = ANALYTICS_CHAPTERS.find((item) => item.name === chapterName);
    if (!chapter?.lectures.length) return;
    setSelectedChapter(chapterName);
    setSelectedLecture(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <UnderstandingCard
          selectedChapter={selectedChapter}
          selectedLecture={selectedLecture}
          onSelectChapter={selectChapter}
          onSelectLecture={setSelectedLecture}
        />
        <WeakestTopicsCard chapterName={selectedChapter} />
      </View>
      <StudentsUnderstandingCard
        chapterName={selectedChapter}
        lectureNumber={selectedLecture}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 0,
    flexDirection: 'row',
    gap: 16,
  },
  left: {
    flex: 768,
    minWidth: 0,
    minHeight: 0,
    gap: 16,
    overflow: 'hidden',
  },
});

export default Analytics;
