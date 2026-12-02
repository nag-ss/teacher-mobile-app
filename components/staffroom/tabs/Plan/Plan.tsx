import React, { useEffect, useMemo, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import ChaptersList from '@/components/staffroom/tabs/Plan/tabs/ChaptersList';
import LecturesList from '@/components/staffroom/tabs/Plan/tabs/LecturesList';
import {
  getChaptersSummary,
  getLecturesSummary,
  getPlanForClass,
} from '@/demoData/planDemoData';

type Props = {
  classId: string;
};

const Plan = ({ classId }: Props) => {
  const plan = useMemo(() => getPlanForClass(classId), [classId]);
  const [selectedChapterNumber, setSelectedChapterNumber] = useState(
    () => plan.chapters[0]?.number ?? 1,
  );

  useEffect(() => {
    setSelectedChapterNumber(
      getPlanForClass(classId).chapters[0]?.number ?? 1,
    );
  }, [classId]);

  const selectedChapter =
    plan.chapters.find((chapter) => chapter.number === selectedChapterNumber) ??
    plan.chapters[0];
  const lectures = selectedChapter?.lectures ?? [];

  return (
    <View style={styles.container}>
      <ChaptersList
        chapters={plan.chapters}
        selectedId={selectedChapter?.number ?? 1}
        onSelect={setSelectedChapterNumber}
        summary={getChaptersSummary(plan.chapters)}
      />
      <LecturesList
        lectures={lectures}
        summary={getLecturesSummary(lectures)}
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
});

export default Plan;
