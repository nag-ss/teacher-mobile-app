import type { StaffRoomCardState } from '@/demoData/staffRoomDemoData';

export type PlanLectureDemo = {
  number: number;
  title: string;
  tags: string[];
  status: StaffRoomCardState;
  /** ISO time when the teacher tapped "Ready for class". */
  preppedAt?: string;
};

export type PlanChapterDemo = {
  number: number;
  title: string;
  done: boolean;
  meta: string;
  lectures: PlanLectureDemo[];
};

export type PlanClassDemo = {
  chapters: PlanChapterDemo[];
};

const lecture = (
  number: number,
  title: string,
  tags: string[],
  status: StaffRoomCardState = 'unpreped',
): PlanLectureDemo => ({ number, title, tags, status });

const makeChapter = (
  number: number,
  title: string,
  lectures: PlanLectureDemo[],
  options?: { done?: boolean },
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
    lectures,
  };
};

/** VIII-A · Algebra */
const CLASS_1_CHAPTERS: PlanChapterDemo[] = [
  makeChapter(
    1,
    'Numbers',
    [
      lecture(1, 'Place value', ['meaning', 'place value'], 'preped'),
      lecture(2, 'Comparing numbers', ['order', 'symbols'], 'preped'),
    ],
    { done: true },
  ),
  makeChapter(
    2,
    'Integers',
    [
      lecture(1, 'Number line', ['integers', 'line'], 'preped'),
      lecture(2, 'Addition & subtraction', ['ops'], 'preped'),
    ],
    { done: true },
  ),
  makeChapter(3, 'Factorisation', [
    lecture(1, 'Factors & multiples', ['basics'], 'preped'),
    lecture(2, 'Common factors', ['HCF'], 'preped'),
    lecture(3, 'Difference of squares', ['identity', 'algebra'], 'preped'),
    lecture(4, 'Perfect squares', ['squares'], 'reflect'),
    lecture(5, 'Word problems', ['practice'], 'unpreped'),
    lecture(6, 'Splitting the middle term', ['quadratic', 'practice'], 'unpreped'),
    lecture(7, 'Factorisation review', ['review', 'mixed'], 'unpreped'),
  ]),
  makeChapter(4, 'Algebraic expressions', [
    lecture(1, 'Variables', ['intro'], 'unpreped'),
  ]),
];

/** VII-B · Geometry */
const CLASS_2_CHAPTERS: PlanChapterDemo[] = [
  makeChapter(
    1,
    'Lines & Angles',
    [
      lecture(1, 'Types of angles', ['acute', 'obtuse'], 'preped'),
      lecture(2, 'Parallel lines', ['transversal'], 'preped'),
    ],
    { done: true },
  ),
  makeChapter(2, 'Triangles', [
    lecture(1, 'Triangle basics', ['sides', 'angles'], 'preped'),
    lecture(2, 'Congruence criteria', ['SAS', 'ASA'], 'preped'),
    lecture(3, 'Isosceles triangles', ['properties'], 'unpreped'),
    lecture(4, 'Right triangles', ['pythagoras'], 'unpreped'),
  ]),
  makeChapter(3, 'Quadrilaterals', [
    lecture(1, 'Parallelogram', ['properties'], 'unpreped'),
    lecture(2, 'Rhombus & square', ['special'], 'unpreped'),
  ]),
];

/** IX-C · Science */
const CLASS_3_CHAPTERS: PlanChapterDemo[] = [
  makeChapter(
    1,
    'Matter',
    [
      lecture(1, 'States of matter', ['solid', 'liquid'], 'preped'),
      lecture(2, 'Change of state', ['heat'], 'preped'),
    ],
    { done: true },
  ),
  makeChapter(2, 'Motion', [
    lecture(1, 'Distance & displacement', ['basics'], 'preped'),
    lecture(2, 'Speed & velocity', ['graphs'], 'check_again'),
    lecture(3, 'Acceleration', ['equations'], 'unpreped'),
    lecture(4, 'Uniform motion', ['practice'], 'unpreped'),
  ]),
  makeChapter(3, 'Force & Laws', [
    lecture(1, 'Newton’s first law', ['inertia'], 'unpreped'),
    lecture(2, 'Newton’s second law', ['F=ma'], 'unpreped'),
  ]),
];

/** VIII-B · Algebra */
const CLASS_4_CHAPTERS: PlanChapterDemo[] = [
  makeChapter(
    1,
    'Polynomials',
    [
      lecture(1, 'Degree of polynomial', ['basics'], 'preped'),
      lecture(2, 'Remainder theorem', ['division'], 'preped'),
      lecture(3, 'Factor theorem', ['roots'], 'preped'),
    ],
    { done: true },
  ),
  makeChapter(
    2,
    'Linear equations',
    [
      lecture(1, 'One variable', ['solve'], 'preped'),
      lecture(2, 'Word problems', ['application'], 'preped'),
    ],
    { done: true },
  ),
  makeChapter(3, 'Graphs', [
    lecture(1, 'Plotting points', ['coordinate'], 'unpreped'),
  ]),
];

/** X-A · Trigonometry */
const CLASS_5_CHAPTERS: PlanChapterDemo[] = [
  makeChapter(1, 'Intro to Trig', [
    lecture(1, 'Ratios in a right triangle', ['SOHCAHTOA'], 'live_now'),
    lecture(2, 'Sin & Cos', ['identities'], 'unpreped'),
    lecture(3, 'Tan and reciprocal', ['ratios'], 'unpreped'),
  ]),
  makeChapter(2, 'Identities', [
    lecture(1, 'Basic identities', ['prove'], 'unpreped'),
    lecture(2, 'Complementary angles', ['co-function'], 'unpreped'),
  ]),
  makeChapter(3, 'Heights & Distances', [
    lecture(1, 'Angle of elevation', ['application'], 'unpreped'),
  ]),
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
