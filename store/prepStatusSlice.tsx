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
  pendingToast: string | null;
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
  pendingToast: null,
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
      }>,
    ) => {
      const { classId, chapterNumber, lectureNumber } = action.payload;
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
      }

      state.focusByClassId[classId] = focus;
      state.pendingToast = `Lecture ${focus.lectureNumber} is prepped.`;
    },
    clearPendingToast: (state) => {
      state.pendingToast = null;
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

export const { markClassReady, clearPendingToast, updatePlanChapters } =
  prepStatusSlice.actions;
export default prepStatusSlice.reducer;
