import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  PREP_CLASS_DATA,
  type PrepClassData,
  type PrepClassItem,
} from '@/demoData/prepClassDemoData';

/** The class and lecture being prepared. */
export type PrepLecture = {
  classId: string;
  chapterNumber?: number;
  lectureNumber?: number;
};

type PrepClassState = {
  /** Each lecture has its own list, see `getLectureKey`. */
  byLecture: Record<string, PrepClassData>;
};

export const getLectureKey = ({
  classId,
  chapterNumber,
  lectureNumber,
}: PrepLecture) => `${classId}/${chapterNumber ?? ''}/${lectureNumber ?? ''}`;

const initialState: PrepClassState = { byLecture: {} };

// API: replace these reducers with thunks that load, add, update and delete items.
const prepClassSlice = createSlice({
  name: 'prepClass',
  initialState,
  reducers: {
    addPrepItem: (
      state,
      action: PayloadAction<{ lectureKey: string; item: PrepClassItem }>,
    ) => {
      const { lectureKey, item } = action.payload;
      const data = state.byLecture[lectureKey] ?? PREP_CLASS_DATA;
      state.byLecture[lectureKey] = { ...data, items: [...data.items, item] };
    },
    updatePrepItem: (
      state,
      action: PayloadAction<{
        lectureKey: string;
        id: string;
        changes: Partial<PrepClassItem>;
      }>,
    ) => {
      const { lectureKey, id, changes } = action.payload;
      const data = state.byLecture[lectureKey] ?? PREP_CLASS_DATA;
      state.byLecture[lectureKey] = {
        ...data,
        items: data.items.map((item) =>
          item.id === id ? { ...item, ...changes } : item,
        ),
      };
    },
    deletePrepItem: (
      state,
      action: PayloadAction<{ lectureKey: string; id: string }>,
    ) => {
      const { lectureKey, id } = action.payload;
      const data = state.byLecture[lectureKey] ?? PREP_CLASS_DATA;
      state.byLecture[lectureKey] = {
        ...data,
        items: data.items.filter((item) => item.id !== id),
      };
    },
  },
});

export const { addPrepItem, updatePrepItem, deletePrepItem } =
  prepClassSlice.actions;

/** Lectures that haven't been changed yet show the demo data. */
export const selectPrepClass =
  (lectureKey: string) =>
  (state: { prepClass: PrepClassState }): PrepClassData =>
    state.prepClass.byLecture[lectureKey] ?? PREP_CLASS_DATA;

export default prepClassSlice.reducer;
