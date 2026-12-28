import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  DEMO_STAFF_ROOM_CARDS,
  type StaffRoomCardDemo,
} from '@/demoData/staffRoomDemoData';
import {
  DEMO_PLAN_BY_CLASS_ID,
  type PlanChapterDemo,
} from '@/demoData/planDemoData';

const cloneChapters = (chapters: PlanChapterDemo[]): PlanChapterDemo[] =>
  chapters.map((chapter) => ({
    ...chapter,
    lectures: chapter.lectures.map((lecture) => ({ ...lecture })),
  }));

export type PrepFocus = {
  chapterNumber: number;
  lectureNumber: number;
};

type PrepStatusState = {
  cards: StaffRoomCardDemo[];
  plansByClassId: Record<string, PlanChapterDemo[]>;
  focusByClassId: Record<string, PrepFocus>;
};

export const findFirstUnpreped = (
  chapters: PlanChapterDemo[],
): PrepFocus | null => {
  for (const chapter of chapters) {
    for (const lecture of chapter.lectures) {
      if (lecture.status === 'unpreped') {
        return {
          chapterNumber: chapter.number,
          lectureNumber: lecture.number,
        };
      }
    }
  }
  return null;
};

const initialState: PrepStatusState = {
  cards: DEMO_STAFF_ROOM_CARDS.map((card) => ({ ...card })),
  plansByClassId: Object.fromEntries(
    Object.entries(DEMO_PLAN_BY_CLASS_ID).map(([classId, plan]) => [
      classId,
      cloneChapters(plan.chapters),
    ]),
  ),
  focusByClassId: {},
};

const prepStatusSlice = createSlice({
  name: 'prepStatus',
  initialState,
  reducers: {
    markClassReady: (
      state,
      action: PayloadAction<{
        classId: string;
        chapterNumber?: number;
        lectureNumber?: number;
        preppedAt: string;
      }>,
    ) => {
      const { classId, chapterNumber, lectureNumber, preppedAt } =
        action.payload;
      const chapters = state.plansByClassId[classId] ?? [];

      const focus =
        chapterNumber != null && lectureNumber != null
          ? { chapterNumber, lectureNumber }
          : findFirstUnpreped(chapters);

      const card = state.cards.find((item) => item.id === classId);
      if (card?.state === 'unpreped') {
        card.state = 'preped';
      }

      if (!focus) return;

      const chapter = chapters.find(
        (item) => item.number === focus.chapterNumber,
      );
      const lecture = chapter?.lectures.find(
        (item) => item.number === focus.lectureNumber,
      );
      if (lecture?.status === 'unpreped') {
        lecture.status = 'preped';
        lecture.preppedAt = preppedAt;
      }

      state.focusByClassId[classId] = focus;
    },
    updatePlanChapters: (
      state,
      action: PayloadAction<{ classId: string; chapters: PlanChapterDemo[] }>,
    ) => {
      state.plansByClassId[action.payload.classId] = cloneChapters(
        action.payload.chapters,
      );
    },
  },
});

export const { markClassReady, updatePlanChapters } = prepStatusSlice.actions;

export const selectLecture =
  (classId: string, chapterNumber?: number, lectureNumber?: number) =>
  (state: { prepStatus: PrepStatusState }) =>
    state.prepStatus.plansByClassId[classId]
      ?.find((chapter) => chapter.number === chapterNumber)
      ?.lectures.find((lecture) => lecture.number === lectureNumber);

export default prepStatusSlice.reducer;
