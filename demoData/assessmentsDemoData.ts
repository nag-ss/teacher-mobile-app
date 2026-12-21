export type AssessmentKind = 'Quiz' | 'Notebook Check';

export type AssessmentDemo = {
  id: string;
  classId: string;
  chapterNumber: number;
  kind: AssessmentKind;
  title: string;
  lectureNumber: number;
  topic: string;
  date: string;
  took: number;
  total: number;
  average: number;
  /** Score-band weights: low · mid · high */
  distribution: [number, number, number];
};

export type AssessmentSummaryDemo = {
  classId: string;
  label: string;
  average: number;
  insight: string;
};

export const DEMO_ASSESSMENTS: AssessmentDemo[] = [
  // Class 1 · VIII-A Algebra · Factorisation
  {
    id: '1-q1',
    classId: '1',
    chapterNumber: 3,
    kind: 'Quiz',
    title: 'Splitting the middle term',
    lectureNumber: 4,
    topic: 'Factorisation',
    date: 'Mon 15',
    took: 46,
    total: 48,
    average: 58,
    distribution: [34, 28, 38],
  },
  {
    id: '1-q2',
    classId: '1',
    chapterNumber: 3,
    kind: 'Quiz',
    title: 'Grouping',
    lectureNumber: 3,
    topic: 'Factorisation',
    date: 'Fri 12',
    took: 47,
    total: 48,
    average: 64,
    distribution: [28, 32, 40],
  },
  {
    id: '1-q3',
    classId: '1',
    chapterNumber: 3,
    kind: 'Quiz',
    title: 'Taking out common factors',
    lectureNumber: 2,
    topic: 'Factorisation',
    date: 'Wed 10',
    took: 45,
    total: 48,
    average: 71,
    distribution: [22, 30, 48],
  },
  {
    id: '1-q4',
    classId: '1',
    chapterNumber: 3,
    kind: 'Quiz',
    title: 'What is factorising?',
    lectureNumber: 1,
    topic: 'Factorisation',
    date: 'Mon 8',
    took: 48,
    total: 48,
    average: 80,
    distribution: [14, 26, 60],
  },
  {
    id: '1-n1',
    classId: '1',
    chapterNumber: 3,
    kind: 'Notebook Check',
    title: 'Perfect squares practice',
    lectureNumber: 4,
    topic: 'Factorisation',
    date: 'Sun 14',
    took: 41,
    total: 48,
    average: 62,
    distribution: [30, 34, 36],
  },
  {
    id: '1-n2',
    classId: '1',
    chapterNumber: 2,
    kind: 'Notebook Check',
    title: 'Integer number line',
    lectureNumber: 1,
    topic: 'Integers',
    date: 'Tue 3',
    took: 48,
    total: 48,
    average: 84,
    distribution: [10, 22, 68],
  },

  // Class 2 · VII-B Geometry
  {
    id: '2-q1',
    classId: '2',
    chapterNumber: 2,
    kind: 'Quiz',
    title: 'Congruence criteria',
    lectureNumber: 2,
    topic: 'Triangles',
    date: 'Mon 15',
    took: 40,
    total: 42,
    average: 61,
    distribution: [32, 30, 38],
  },
  {
    id: '2-q2',
    classId: '2',
    chapterNumber: 2,
    kind: 'Quiz',
    title: 'Triangle basics',
    lectureNumber: 1,
    topic: 'Triangles',
    date: 'Fri 12',
    took: 42,
    total: 42,
    average: 73,
    distribution: [18, 28, 54],
  },
  {
    id: '2-n1',
    classId: '2',
    chapterNumber: 1,
    kind: 'Notebook Check',
    title: 'Types of angles',
    lectureNumber: 1,
    topic: 'Lines & Angles',
    date: 'Wed 10',
    took: 39,
    total: 42,
    average: 77,
    distribution: [16, 24, 60],
  },
  {
    id: '2-q3',
    classId: '2',
    chapterNumber: 1,
    kind: 'Quiz',
    title: 'Parallel lines',
    lectureNumber: 2,
    topic: 'Lines & Angles',
    date: 'Mon 8',
    took: 41,
    total: 42,
    average: 69,
    distribution: [24, 30, 46],
  },

  // Class 3 · IX-C Science
  {
    id: '3-q1',
    classId: '3',
    chapterNumber: 2,
    kind: 'Quiz',
    title: 'Speed & velocity',
    lectureNumber: 2,
    topic: 'Motion',
    date: 'Mon 15',
    took: 34,
    total: 36,
    average: 55,
    distribution: [38, 30, 32],
  },
  {
    id: '3-n1',
    classId: '3',
    chapterNumber: 2,
    kind: 'Notebook Check',
    title: 'Distance & displacement',
    lectureNumber: 1,
    topic: 'Motion',
    date: 'Fri 12',
    took: 36,
    total: 36,
    average: 70,
    distribution: [20, 32, 48],
  },
  {
    id: '3-q2',
    classId: '3',
    chapterNumber: 3,
    kind: 'Quiz',
    title: 'Newton’s first law',
    lectureNumber: 1,
    topic: 'Force & Laws',
    date: 'Wed 10',
    took: 33,
    total: 36,
    average: 66,
    distribution: [26, 34, 40],
  },

  // Class 4 · VIII-B Algebra
  {
    id: '4-q1',
    classId: '4',
    chapterNumber: 1,
    kind: 'Quiz',
    title: 'Remainder theorem',
    lectureNumber: 2,
    topic: 'Graphs',
    date: 'Mon 15',
    took: 43,
    total: 45,
    average: 59,
    distribution: [36, 28, 36],
  },
  {
    id: '4-n1',
    classId: '4',
    chapterNumber: 2,
    kind: 'Notebook Check',
    title: 'One variable equations',
    lectureNumber: 1,
    topic: 'Linear equations',
    date: 'Sun 14',
    took: 44,
    total: 45,
    average: 72,
    distribution: [18, 30, 52],
  },

  // Class 5 · X-A Trig
  {
    id: '5-q1',
    classId: '5',
    chapterNumber: 1,
    kind: 'Quiz',
    title: 'Sin & Cos',
    lectureNumber: 2,
    topic: 'Intro to Trig',
    date: 'Mon 15',
    took: 37,
    total: 39,
    average: 57,
    distribution: [35, 30, 35],
  },
  {
    id: '5-q2',
    classId: '5',
    chapterNumber: 1,
    kind: 'Quiz',
    title: 'Ratios in a right triangle',
    lectureNumber: 1,
    topic: 'Intro to Trig',
    date: 'Fri 12',
    took: 39,
    total: 39,
    average: 74,
    distribution: [16, 28, 56],
  },
  {
    id: '5-n1',
    classId: '5',
    chapterNumber: 2,
    kind: 'Notebook Check',
    title: 'Basic identities',
    lectureNumber: 1,
    topic: 'Identities',
    date: 'Wed 10',
    took: 35,
    total: 39,
    average: 63,
    distribution: [28, 32, 40],
  },
];

export const DEMO_ASSESSMENT_SUMMARIES: AssessmentSummaryDemo[] = [
  {
    classId: '1',
    label: 'QUIZ AVERAGE · FACTORISATION',
    average: 68,
    insight:
      'Falling across lectures 1–4 · lecture 4 (signs) was the lowest',
  },
  {
    classId: '2',
    label: 'QUIZ AVERAGE · TRIANGLES',
    average: 67,
    insight:
      'Congruence dipped after lecture 2 · criteria need a quick recap',
  },
  {
    classId: '3',
    label: 'QUIZ AVERAGE · MOTION',
    average: 55,
    insight:
      'Velocity graphs are the weak spot · 14 students missed lecture 2',
  },
  {
    classId: '4',
    label: 'QUIZ AVERAGE · GRAPHS',
    average: 59,
    insight:
      'Remainder theorem held most back · plotting was steadier',
  },
  {
    classId: '5',
    label: 'QUIZ AVERAGE · INTRO TO TRIG',
    average: 66,
    insight:
      'Sin & Cos quiz lowest so far · ratios lecture scored higher',
  },
];

export const ASSESSMENT_CLASS_AVERAGE = {
  label: 'CLASS AVERAGE',
  average: 58,
  bands: [
    { label: '7 below 5', flex: 7, color: '#1F1E1C' },
    { label: '26 between 5 and 7', flex: 26, color: '#CFCBC2' },
    { label: '15 above 7', flex: 15, color: '#9C988F' },
  ],
  insight:
    'Most lost marks on signs (Q4, Q5): they picked right numbers with wrong signs.',
  section: 'QUESTION BY QUESTION · % RIGHT',
  questions: [
    { id: 'Q1', label: 'Q1 · factorise x² – 7x + 10', pct: 72 },
    { id: 'Q2', label: 'Q2 · area x² – x – 12', pct: 61 },
    { id: 'Q3', label: 'Q3 · x² + 2x – 15', pct: 44 },
    { id: 'Q4', label: 'Q4 · signs, both negative', pct: 38 },
    { id: 'Q5', label: 'Q5 · signs, one negative', pct: 35 },
    { id: 'Q6', label: 'Q6 · check by expanding', pct: 79 },
    { id: 'Q7', label: 'Q7 · explain why (subjective)', pct: 52 },
    { id: 'Q8', label: 'Q8 · split the middle term', pct: 48 },
    { id: 'Q9', label: 'Q9 · check factors by expanding', pct: 66 },
    { id: 'Q10', label: 'Q10 · write the factors', pct: 41 },
  ],
};

export const ASSESSMENT_STUDENTS = {
  title: 'Students',
  sort: 'lowest first',
  max: 10,
  average: 41,
  trend: '-15 this week',
  students: [
    { name: 'Dev Patel', score: 2 },
    { name: 'Rohan Mehta', score: 3 },
    { name: 'Aisha Khan', score: 3 },
    { name: 'Sneha Nair', score: 4 },
    { name: 'Imran Khan', score: 4 },
    { name: 'Priya Shah', score: 5 },
    { name: 'Kabir Joshi', score: 6 },
    { name: 'Meera Iyer', score: 7 },
    { name: 'Nisha Verma', score: 8 },
    { name: 'Tara Gupta', score: 9 },
    { name: 'Aarav Reddy', score: 10 },
  ],
};

export const getAssessmentsForClass = (classId: string): AssessmentDemo[] =>
  DEMO_ASSESSMENTS.filter((item) => item.classId === classId);

export const getAssessmentSummaryForClass = (
  classId: string,
): AssessmentSummaryDemo =>
  DEMO_ASSESSMENT_SUMMARIES.find((item) => item.classId === classId) ?? {
    classId,
    label: 'QUIZ AVERAGE',
    average: 0,
    insight: 'No assessment data yet',
  };
