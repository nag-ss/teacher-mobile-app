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

const getCurrentLecture = (lectureTitle: string) => {
  const match = lectureTitle.match(/Lecture\s+(\d+)/);
  return match ? Number(match[1]) : null;
};

const getCurrentChapter = (topic: string) =>
  ANALYTICS_CHAPTERS.find((chapter) => chapter.name === topic)?.name ??
  ANALYTICS_CHAPTERS[0].name;

const Analytics = ({ classId }: Props) => {
  const currentClass =
    DEMO_STAFF_ROOM_CARDS.find((card) => card.id === classId) ??
    DEMO_STAFF_ROOM_CARDS[0];
  const currentChapter = getCurrentChapter(currentClass.topic);
  const currentLecture = getCurrentLecture(currentClass.lectureTitle);

  const [selectedChapter, setSelectedChapter] = useState(currentChapter);
  const [selectedLecture, setSelectedLecture] = useState<number | null>(
    currentLecture,
  );

  useEffect(() => {
    setSelectedChapter(currentChapter);
    setSelectedLecture(currentLecture);
  }, [classId, currentChapter, currentLecture]);

  const selectChapter = (chapterName: string) => {
    setSelectedChapter(chapterName);
    setSelectedLecture(
      chapterName === currentChapter ? currentLecture : null,
    );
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
