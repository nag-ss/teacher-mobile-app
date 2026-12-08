import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import ChaptersList from '@/components/staffroom/tabs/Plan/panels/ChaptersList';
import LecturesList from '@/components/staffroom/tabs/Plan/panels/LecturesList';
import { useToastMessage } from '@/components/staffroom/Modals/hooks/useToastMessage';
import {
  getChaptersSummary,
  getLecturesSummary,
  getPlanForClass,
  type PlanChapterDemo,
} from '@/demoData/planDemoData';

type Props = {
  classId: string;
  focusChapterNumber?: number;
  focusLectureNumber?: number;
  onPlanChanged?: () => void;
};

const cloneChapters = (chapters: PlanChapterDemo[]): PlanChapterDemo[] =>
  chapters.map((chapter) => ({
    ...chapter,
    lectures: chapter.lectures.map((lecture) => ({ ...lecture })),
  }));

const withLectureMeta = (
  chapter: PlanChapterDemo,
  lectures: PlanChapterDemo['lectures'],
): PlanChapterDemo => {
  const count = lectures.length;
  return {
    ...chapter,
    lectures,
    meta: chapter.done
      ? 'Done'
      : count === 1
        ? '1 lecture'
        : `${count} lectures`,
  };
};

const Plan = ({
  classId,
  focusChapterNumber,
  focusLectureNumber,
  onPlanChanged,
}: Props) => {
  const [chapters, setChapters] = useState(() =>
    cloneChapters(getPlanForClass(classId).chapters),
  );
  const [selectedChapterNumber, setSelectedChapterNumber] = useState(
    () =>
      focusChapterNumber ??
      getPlanForClass(classId).chapters[0]?.number ??
      1,
  );
  const { toastMessage, showToast } = useToastMessage();

  useEffect(() => {
    const next = cloneChapters(getPlanForClass(classId).chapters);
    setChapters(next);
    setSelectedChapterNumber(
      focusChapterNumber ?? next[0]?.number ?? 1,
    );
  }, [classId]);

  useEffect(() => {
    if (focusChapterNumber != null) {
      setSelectedChapterNumber(focusChapterNumber);
    }
  }, [focusChapterNumber, focusLectureNumber]);

  const selectedChapter =
    chapters.find((chapter) => chapter.number === selectedChapterNumber) ??
    chapters[0];
  const lectures = selectedChapter?.lectures ?? [];

  const updateSelectedChapter = (
    updater: (chapter: PlanChapterDemo) => PlanChapterDemo,
  ) => {
    setChapters((prev) =>
      prev.map((chapter) =>
        chapter.number === selectedChapterNumber ? updater(chapter) : chapter,
      ),
    );
  };

  return (
    <View style={styles.container}>
      <ChaptersList
        chapters={chapters}
        selectedId={selectedChapter?.number ?? 1}
        onSelect={setSelectedChapterNumber}
        summary={getChaptersSummary(chapters)}
        toastMessage={toastMessage}
      />
      <LecturesList
        classId={classId}
        lectures={lectures}
        summary={getLecturesSummary(lectures)}
        chapterTitle={selectedChapter?.title ?? ''}
        focusLectureNumber={focusLectureNumber}
        onUpdateLectureTitle={(lectureNumber, title) => {
          updateSelectedChapter((chapter) => ({
            ...chapter,
            lectures: chapter.lectures.map((lecture) =>
              lecture.number === lectureNumber ? { ...lecture, title } : lecture,
            ),
          }));
          showToast('Lecture edited');
          onPlanChanged?.();
        }}
        onAddLecture={(title, afterLectureNumber) => {
          updateSelectedChapter((chapter) => {
            const insertAt =
              afterLectureNumber == null
                ? 0
                : Math.max(
                    0,
                    chapter.lectures.findIndex(
                      (lecture) => lecture.number === afterLectureNumber,
                    ) + 1,
                  );
            const nextLectures = [...chapter.lectures];
            nextLectures.splice(insertAt, 0, {
              number: 0,
              title,
              tags: [],
              status: 'unpreped',
            });
            const renumbered = nextLectures.map((lecture, index) => ({
              ...lecture,
              number: index + 1,
            }));
            return withLectureMeta(chapter, renumbered);
          });
          showToast('Lecture added');
          onPlanChanged?.();
        }}
        onDeleteLecture={(lectureNumber) => {
          updateSelectedChapter((chapter) => {
            const filtered = chapter.lectures.filter(
              (lecture) => lecture.number !== lectureNumber,
            );
            const renumbered = filtered.map((lecture, index) => ({
              ...lecture,
              number: index + 1,
            }));
            return withLectureMeta(chapter, renumbered);
          });
          showToast('Lecture deleted');
          onPlanChanged?.();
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
