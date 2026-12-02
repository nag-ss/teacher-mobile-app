import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import ChaptersList from '@/components/staffroom/tabs/Plan/tabs/ChaptersList';
import LecturesList from '@/components/staffroom/tabs/Plan/tabs/LecturesList';
import {
  getChaptersSummary,
  getLecturesSummary,
  getPlanForClass,
  type PlanChapterDemo,
} from '@/demoData/planDemoData';

type Props = {
  classId: string;
};

const cloneChapters = (chapters: PlanChapterDemo[]): PlanChapterDemo[] =>
  chapters.map((chapter) => ({
    ...chapter,
    lectures: chapter.lectures.map((lecture) => ({ ...lecture })),
  }));

const Plan = ({ classId }: Props) => {
  const [chapters, setChapters] = useState(() =>
    cloneChapters(getPlanForClass(classId).chapters),
  );
  const [selectedChapterNumber, setSelectedChapterNumber] = useState(
    () => getPlanForClass(classId).chapters[0]?.number ?? 1,
  );

  useEffect(() => {
    const next = cloneChapters(getPlanForClass(classId).chapters);
    setChapters(next);
    setSelectedChapterNumber(next[0]?.number ?? 1);
  }, [classId]);

  const selectedChapter =
    chapters.find((chapter) => chapter.number === selectedChapterNumber) ??
    chapters[0];
  const lectures = selectedChapter?.lectures ?? [];

  return (
    <View style={styles.container}>
      <ChaptersList
        chapters={chapters}
        selectedId={selectedChapter?.number ?? 1}
        onSelect={setSelectedChapterNumber}
        summary={getChaptersSummary(chapters)}
      />
      <LecturesList
        lectures={lectures}
        summary={getLecturesSummary(lectures)}
        chapterTitle={selectedChapter?.title ?? ''}
        onUpdateLectureTitle={(lectureNumber, title) => {
          setChapters((prev) =>
            prev.map((chapter) =>
              chapter.number !== selectedChapterNumber
                ? chapter
                : {
                    ...chapter,
                    lectures: chapter.lectures.map((lecture) =>
                      lecture.number === lectureNumber
                        ? { ...lecture, title }
                        : lecture,
                    ),
                  },
            ),
          );
        }}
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
