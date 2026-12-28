import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import ChaptersList from '@/components/staffroom/tabs/Plan/panels/ChaptersList';
import LecturesList from '@/components/staffroom/tabs/Plan/panels/LecturesList';
import { useToastMessage } from '@/components/Toast/useToastMessage';
import {
  getChaptersSummary,
  getLecturesSummary,
  type PlanChapterDemo,
} from '@/demoData/planDemoData';
import {
  clearPendingToast,
  findFirstUnpreped,
  updatePlanChapters,
  type PrepFocus,
} from '@/store/prepStatusSlice';

type Props = {
  classId: string;
  focusChapterNumber?: number;
  focusLectureNumber?: number;
  onPlanChanged?: () => void;
};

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
  const dispatch = useDispatch();
  const chapters = useSelector(
    (state: any) =>
      (state.prepStatus.plansByClassId[classId] as PlanChapterDemo[]) ?? [],
  );
  const storedFocus = useSelector(
    (state: any) =>
      state.prepStatus.focusByClassId[classId] as PrepFocus | undefined,
  );
  const pendingToast = useSelector(
    (state: any) => state.prepStatus.pendingToast as string | null,
  );
  const fallback = storedFocus ?? findFirstUnpreped(chapters);
  const chapterFocus =
    focusChapterNumber ?? fallback?.chapterNumber ?? chapters[0]?.number ?? 1;
  const lectureFocus = focusLectureNumber ?? fallback?.lectureNumber;

  const [selectedChapterNumber, setSelectedChapterNumber] = useState(
    () => chapterFocus,
  );
  const { toastMessage, showToast } = useToastMessage();

  useEffect(() => {
    setSelectedChapterNumber(chapterFocus);
  }, [classId, chapterFocus, storedFocus]);

  useEffect(() => {
    if (!pendingToast) return;
    showToast(pendingToast);
    dispatch(clearPendingToast());
  }, [pendingToast, showToast, dispatch]);

  const selectedChapter =
    chapters.find((chapter) => chapter.number === selectedChapterNumber) ??
    chapters[0];
  const lectures = selectedChapter?.lectures ?? [];
  const chapterRef = selectedChapter
    ? `Chapter ${selectedChapter.number} · ${selectedChapter.title}`
    : 'this chapter';

  const commitChapters = (next: PlanChapterDemo[]) => {
    dispatch(updatePlanChapters({ classId, chapters: next }));
  };

  const updateSelectedChapter = (
    updater: (chapter: PlanChapterDemo) => PlanChapterDemo,
  ) => {
    commitChapters(
      chapters.map((chapter) =>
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
        lectures={lectures}
        summary={getLecturesSummary(lectures)}
        chapterTitle={selectedChapter?.title ?? ''}
        focusLectureNumber={lectureFocus}
        onUpdateLectureTitle={(lectureNumber, title) => {
          updateSelectedChapter((chapter) => ({
            ...chapter,
            lectures: chapter.lectures.map((lecture) =>
              lecture.number === lectureNumber ? { ...lecture, title } : lecture,
            ),
          }));
          showToast(`Lecture ${lectureNumber} edited in ${chapterRef}.`);
          onPlanChanged?.();
        }}
        onAddLecture={(title, afterLectureNumber) => {
          const insertAt =
            afterLectureNumber == null
              ? 0
              : Math.max(
                  0,
                  lectures.findIndex(
                    (lecture) => lecture.number === afterLectureNumber,
                  ) + 1,
                );
          const newLectureNumber = insertAt + 1;
          updateSelectedChapter((chapter) => {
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
          showToast(`Lecture ${newLectureNumber} added in ${chapterRef}.`);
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
          showToast(`Lecture ${lectureNumber} deleted in ${chapterRef}.`);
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
