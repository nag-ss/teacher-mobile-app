export type PlanLectureDemo = {
  number: number;
  title: string;
  tags: string[];
};

export type PlanChapterDemo = {
  number: number;
  title: string;
  done: boolean;
  meta: string;
  selectedMeta?: string;
  lectures: PlanLectureDemo[];
};

export type PlanClassDemo = {
  chapters: PlanChapterDemo[];
};

export type PlanLectureMenuItem = {
  id: 'edit' | 'delete';
  label: string;
  icon: 'editPen' | 'bin';
  variant: 'default' | 'danger';
};

export const PLAN_CHAPTERS_HEADER = 'Chapters';
export const PLAN_LECTURES_HEADER = 'Lectures';

export const PLAN_ADD_LECTURE = {
  title: 'Add a lecture',
  hint: 'you choose where it goes',
};

export const DEMO_PLAN_LECTURE_MENU: PlanLectureMenuItem[] = [
  { id: 'edit', label: 'Edit', icon: 'editPen', variant: 'default' },
  { id: 'delete', label: 'Delete', icon: 'bin', variant: 'danger' },
];

const makeChapter = (
  number: number,
  title: string,
  lectures: PlanLectureDemo[],
  options?: { done?: boolean; progressLecture?: number },
): PlanChapterDemo => {
  const done = options?.done ?? false;
  const count = lectures.length;
  const meta = done
    ? 'Done'
    : count === 1
      ? '1 lecture'
      : `${count} lectures`;

  return {
    number,
    title,
    done,
    meta,
    selectedMeta:
      done || options?.progressLecture == null
        ? undefined
        : `Lecture ${options.progressLecture} of ${count}`,
    lectures,
  };
};

/** VIII-A · Algebra */
const CLASS_1_CHAPTERS: PlanChapterDemo[] = [
  makeChapter(1, 'Numbers', [
    { number: 1, title: 'Place value', tags: ['meaning', 'place value'] },
    { number: 2, title: 'Comparing numbers', tags: ['order', 'symbols'] },
  ], { done: true }),
  makeChapter(2, 'Integers', [
    { number: 1, title: 'Number line', tags: ['integers', 'line'] },
    { number: 2, title: 'Addition & subtraction', tags: ['ops'] },
  ], { done: true }),
  makeChapter(3, 'Factorisation', [
    { number: 1, title: 'Factors & multiples', tags: ['basics'] },
    { number: 2, title: 'Common factors', tags: ['HCF'] },
    { number: 3, title: 'Difference of squares', tags: ['identity', 'algebra'] },
    { number: 4, title: 'Perfect squares', tags: ['squares'] },
    { number: 5, title: 'Word problems', tags: ['practice'] },
  ], { progressLecture: 4 }),
  makeChapter(4, 'Algebra Basics', [
    { number: 1, title: 'Variables', tags: ['intro'] },
  ], { progressLecture: 1 }),
];

/** VII-B · Geometry */
const CLASS_2_CHAPTERS: PlanChapterDemo[] = [
  makeChapter(1, 'Lines & Angles', [
    { number: 1, title: 'Types of angles', tags: ['acute', 'obtuse'] },
    { number: 2, title: 'Parallel lines', tags: ['transversal'] },
  ], { done: true }),
  makeChapter(2, 'Triangles', [
    { number: 1, title: 'Triangle basics', tags: ['sides', 'angles'] },
    { number: 2, title: 'Congruence criteria', tags: ['SAS', 'ASA'] },
    { number: 3, title: 'Isosceles triangles', tags: ['properties'] },
    { number: 4, title: 'Right triangles', tags: ['pythagoras'] },
  ], { progressLecture: 2 }),
  makeChapter(3, 'Quadrilaterals', [
    { number: 1, title: 'Parallelogram', tags: ['properties'] },
    { number: 2, title: 'Rhombus & square', tags: ['special'] },
  ], { progressLecture: 1 }),
];

/** IX-C · Science */
const CLASS_3_CHAPTERS: PlanChapterDemo[] = [
  makeChapter(1, 'Matter', [
    { number: 1, title: 'States of matter', tags: ['solid', 'liquid'] },
    { number: 2, title: 'Change of state', tags: ['heat'] },
  ], { done: true }),
  makeChapter(2, 'Motion', [
    { number: 1, title: 'Distance & displacement', tags: ['basics'] },
    { number: 2, title: 'Speed & velocity', tags: ['graphs'] },
    { number: 3, title: 'Acceleration', tags: ['equations'] },
    { number: 4, title: 'Uniform motion', tags: ['practice'] },
  ], { progressLecture: 3 }),
  makeChapter(3, 'Force & Laws', [
    { number: 1, title: 'Newton’s first law', tags: ['inertia'] },
    { number: 2, title: 'Newton’s second law', tags: ['F=ma'] },
  ], { progressLecture: 1 }),
];

/** VIII-B · Algebra */
const CLASS_4_CHAPTERS: PlanChapterDemo[] = [
  makeChapter(1, 'Polynomials', [
    { number: 1, title: 'Degree of polynomial', tags: ['basics'] },
    { number: 2, title: 'Remainder theorem', tags: ['division'] },
    { number: 3, title: 'Factor theorem', tags: ['roots'] },
  ], { done: true }),
  makeChapter(2, 'Linear equations', [
    { number: 1, title: 'One variable', tags: ['solve'] },
    { number: 2, title: 'Word problems', tags: ['application'] },
  ], { done: true }),
  makeChapter(3, 'Graphs', [
    { number: 1, title: 'Plotting points', tags: ['coordinate'] },
  ], { progressLecture: 1 }),
];

/** X-A · Trigonometry */
const CLASS_5_CHAPTERS: PlanChapterDemo[] = [
  makeChapter(1, 'Intro to Trig', [
    { number: 1, title: 'Ratios in a right triangle', tags: ['SOHCAHTOA'] },
    { number: 2, title: 'Sin & Cos', tags: ['identities'] },
    { number: 3, title: 'Tan and reciprocal', tags: ['ratios'] },
  ], { progressLecture: 2 }),
  makeChapter(2, 'Identities', [
    { number: 1, title: 'Basic identities', tags: ['prove'] },
    { number: 2, title: 'Complementary angles', tags: ['co-function'] },
  ], { progressLecture: 1 }),
  makeChapter(3, 'Heights & Distances', [
    { number: 1, title: 'Angle of elevation', tags: ['application'] },
  ], { progressLecture: 1 }),
];

export const DEMO_PLAN_BY_CLASS_ID: Record<string, PlanClassDemo> = {
  '1': { chapters: CLASS_1_CHAPTERS },
  '2': { chapters: CLASS_2_CHAPTERS },
  '3': { chapters: CLASS_3_CHAPTERS },
  '4': { chapters: CLASS_4_CHAPTERS },
  '5': { chapters: CLASS_5_CHAPTERS },
};

export const getPlanForClass = (classId: string): PlanClassDemo =>
  DEMO_PLAN_BY_CLASS_ID[classId] ?? DEMO_PLAN_BY_CLASS_ID['1'];

export const getChaptersSummary = (chapters: PlanChapterDemo[]): string => {
  const chapterCount = chapters.length;
  const lectureCount = chapters.reduce(
    (sum, chapter) => sum + chapter.lectures.length,
    0,
  );
  const chapterLabel =
    chapterCount === 1 ? '1 chapter' : `${chapterCount} chapters`;
  const lectureLabel =
    lectureCount === 1 ? '1 lecture' : `${lectureCount} lectures`;
  return `${chapterLabel} · ${lectureLabel}`;
};

export const getLecturesSummary = (lectures: PlanLectureDemo[]): string => {
  const lectureCount = lectures.length;
  const lectureLabel =
    lectureCount === 1 ? '1 lecture' : `${lectureCount} lectures`;
  const classLabel = lectureCount === 1 ? '1 class' : `${lectureCount} classes`;
  return `${lectureLabel} · ${classLabel}`;
};
