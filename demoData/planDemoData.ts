export type PlanChapterDemo = {
  number: number;
  title: string;
  done: boolean;
  meta: string;
  selectedMeta?: string;
};

export type PlanLectureDemo = {
  number: number;
  title: string;
  tags: string[];
};

export type PlanLectureMenuItem = {
  id: 'edit' | 'delete';
  label: string;
  icon: 'editPen' | 'bin';
  variant: 'default' | 'danger';
};

export const PLAN_CHAPTERS_HEADER = 'Chapters';
export const PLAN_CHAPTERS_SUMMARY = '8 chapters · 57 lectures';

export const PLAN_LECTURES_HEADER = 'Lectures';
export const PLAN_LECTURES_SUMMARY = '8 lectures · 8 classes';

export const PLAN_ADD_LECTURE = {
  title: 'Add a lecture',
  hint: 'you choose where it goes',
};

export const DEMO_PLAN_CHAPTERS: PlanChapterDemo[] = [
  { number: 1, title: 'Numbers', done: true, meta: 'Done' },
  { number: 2, title: 'Integers', done: true, meta: 'Done' },
  { number: 3, title: 'Fractions', done: false, meta: '8 lectures', selectedMeta: 'Lecture 5 of 8' },
  { number: 4, title: 'Decimals', done: false, meta: '7 lectures', selectedMeta: 'Lecture 2 of 7' },
  { number: 5, title: 'Ratio & Proportion', done: false, meta: '6 lectures', selectedMeta: 'Lecture 1 of 6' },
  { number: 6, title: 'Algebra Basics', done: false, meta: '9 lectures', selectedMeta: 'Lecture 4 of 9' },
  { number: 7, title: 'Geometry', done: false, meta: '8 lectures', selectedMeta: 'Lecture 3 of 8' },
  { number: 8, title: 'Data Handling', done: false, meta: '5 lectures', selectedMeta: 'Lecture 1 of 5' },
];

export const DEMO_PLAN_LECTURES: PlanLectureDemo[] = [
  { number: 1, title: 'Numbers', tags: ['meaning', 'place value'] },
  { number: 2, title: 'Comparing numbers', tags: ['order', 'symbols'] },
  { number: 3, title: 'Large numbers', tags: ['lakhs', 'crores'] },
  { number: 4, title: 'Rounding off', tags: ['estimate', 'nearest 10'] },
  { number: 5, title: 'Roman numerals', tags: ['history', 'symbols'] },
  { number: 6, title: 'Word problems', tags: ['practice', 'application'] },
];

export const DEMO_PLAN_LECTURE_MENU: PlanLectureMenuItem[] = [
  { id: 'edit', label: 'Edit', icon: 'editPen', variant: 'default' },
  { id: 'delete', label: 'Delete', icon: 'bin', variant: 'danger' },
];
