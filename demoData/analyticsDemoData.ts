type AnalyticsMetric = {
  label: string;
  value: string;
};

type AnalyticsLecture = {
  number: number;
  title: string;
  score: string;
  metrics: AnalyticsMetric[];
};

export type AnalyticsChapter = {
  name: string;
  lectures: AnalyticsLecture[];
};

const METRIC_LABELS = ['Quiz', 'Note-taking', 'Homework'] as const;

const formatScore = (value: number) => {
  const rounded = Number(Math.min(10, Math.max(1, value)).toFixed(1));
  return rounded === 10 ? '10' : rounded.toFixed(1);
};

const makeLectures = (
  scores: number[],
  titles: string[],
): AnalyticsLecture[] =>
  scores.map((score, index) => ({
    number: index + 1,
    title: titles[index],
    score: formatScore(score),
    metrics: METRIC_LABELS.map((label, metricIndex) => ({
      label,
      value: formatScore(score + (metricIndex - 1) * 0.3),
    })),
  }));

const average = (values: number[]) =>
  formatScore(values.reduce((sum, value) => sum + value, 0) / values.length);

export const getChapterScore = (chapter: AnalyticsChapter) =>
  chapter.lectures.length
    ? average(chapter.lectures.map((lecture) => Number(lecture.score)))
    : '—';

export const getChapterUnderstanding = (chapter: AnalyticsChapter) => {
  if (!chapter.lectures.length) {
    return {
      score: '—',
      meta: chapter.name,
      metrics: METRIC_LABELS.map((label) => ({ label, value: '—' })),
    };
  }

  return {
    score: getChapterScore(chapter),
    meta: `${chapter.lectures.length} lectures · ${chapter.name}`,
    metrics: METRIC_LABELS.map((label, metricIndex) => ({
      label,
      value: average(
        chapter.lectures.map((lecture) =>
          Number(lecture.metrics[metricIndex].value),
        ),
      ),
    })),
  };
};

export const getLectureUnderstanding = (
  chapter: AnalyticsChapter,
  lectureNumber: number,
) => {
  const lecture = chapter.lectures.find((item) => item.number === lectureNumber);

  if (!lecture) return getChapterUnderstanding(chapter);

  return {
    score: lecture.score,
    meta: `Lecture ${lecture.number} - ${lecture.title}`,
    metrics: lecture.metrics,
  };
};

export const ANALYTICS_UNDERSTANDING = {
  label: 'HOW IS MY CLASS DOING · UNDERSTANDING',
  max: '/10',
};

export const ANALYTICS_CHAPTERS: AnalyticsChapter[] = [
  {
    name: 'Numbers',
    lectures: makeLectures(
      [8.6, 7.9, 8.2, 7.4, 8.8, 7.1, 8.0, 7.5, 8.3, 7.8],
      [
        'Place value',
        'Comparing numbers',
        'Rounding numbers',
        'Estimation',
        'Large numbers',
        'Indian place value',
        'International place value',
        'Roman numerals',
        'Playing with numbers',
        'Numbers review',
      ],
    ),
  },
  {
    name: 'Algebraic expressions',
    lectures: makeLectures(
      [
        6.2, 6.8, 7.5, 7.1, 6.4, 7.9, 8.3, 7.0, 6.6, 7.4, 8.0, 7.2, 6.9, 7.7,
        8.4, 7.1, 6.5, 7.3, 7.8, 7.0,
      ],
      [
        'Variables',
        'Terms and coefficients',
        'Like and unlike terms',
        'Addition of expressions',
        'Subtraction of expressions',
        'Multiplying a monomial',
        'Multiplying binomials',
        'Standard identities',
        'Using identities',
        'Simplifying expressions',
        'Evaluating expressions',
        'Word expressions',
        'Finding the value',
        'Patterns in algebra',
        'Formulae',
        'Substitution',
        'Combining expressions',
        'Checking answers',
        'Practice problems',
        'Expressions review',
      ],
    ),
  },
  {
    name: 'Factorisation',
    lectures: makeLectures(
      [
        6.9, 6.4, 6.1, 5.3, 4.4, 5.0, 5.7, 4.8, 5.5, 6.2, 5.1, 4.7, 5.4, 6.0,
        5.6, 4.9, 5.2, 5.8, 6.3, 5.5, 4.6, 5.1, 5.9, 6.4, 5.7,
      ],
      [
        'Factors & multiples',
        'Common factors',
        'Difference of squares',
        'Perfect squares',
        'Word problems',
        'Splitting the middle term',
        'Factorisation review',
        'Prime factorisation',
        'HCF and LCM',
        'Common factor method',
        'Regrouping terms',
        'Factorising identities',
        'Quadratic expressions',
        'Middle term split practice',
        'Signs when splitting',
        'Checking by expanding',
        'Like terms with negatives',
        'Common factors practice',
        'Mixed factorisation',
        'Algebraic fractions intro',
        'Simplifying after factorising',
        'Word problems practice',
        'Error spotting',
        'Exam-style questions',
        'Factorisation recap',
      ],
    ),
  },
  { name: 'Linear equations', lectures: [] },
  { name: 'Graphs', lectures: [] },
];

type WeakestTopic = {
  title: string;
  meta: string;
  score: string;
};

const WEAKEST_TOPICS_BY_CHAPTER: Record<string, WeakestTopic[]> = {
  Numbers: [
    {
      title: 'Place value in decimals',
      meta: 'Numbers · 9 students below 5',
      score: '5.1',
    },
    {
      title: 'Rounding to nearest 10',
      meta: 'Numbers · 7 students below 5',
      score: '5.4',
    },
    {
      title: 'Comparing large numbers',
      meta: 'Numbers · 6 students below 5',
      score: '5.6',
    },
  ],
  'Algebraic expressions': [
    {
      title: 'Combining like terms',
      meta: 'Algebraic expressions · 13 students below 5',
      score: '4.7',
    },
    {
      title: 'Substituting negative values',
      meta: 'Algebraic expressions · 11 students below 5',
      score: '4.9',
    },
    {
      title: 'Expanding simple brackets',
      meta: 'Algebraic expressions · 10 students below 5',
      score: '5.0',
    },
  ],
  Factorisation: [
    {
      title: 'Signs when splitting',
      meta: 'Factorisation · 17 students below 5',
      score: '4.2',
    },
    {
      title: 'Checking by expanding',
      meta: 'Factorisation · 14 students below 5',
      score: '4.8',
    },
    {
      title: 'Like terms with negatives',
      meta: 'Factorisation · 12 students below 5',
      score: '4.5',
    },
    {
      title: 'Common factors',
      meta: 'Factorisation · 11 students below 5',
      score: '4.9',
    },
  ],
};

const CLASS_STUDENTS = [
  'Rohit J.',
  'Pallavi L.',
  'Naveen B.',
  'Meera S.',
  'Kabir P.',
  'Sana K.',
  'Riya D.',
  'Ananya N.',
  'Aarav R.',
  'Divya M.',
  'Vihaan L.',
  'Kiara N.',
];

const CHAPTER_STUDENT_SCORES: Record<string, number[]> = {
  Numbers: [9.6, 8.8, 9.1, 9.4, 8.5, 7.9, 8.2, 6.4, 5.8, 5.2, 5.6, 4.9],
  'Algebraic expressions': [8.7, 9.4, 9.1, 8.3, 7.6, 8.9, 9.0, 5.5, 5.1, 4.8, 6.0, 4.4],
  Factorisation: [9.3, 9.2, 9.1, 7.4, 8.4, 6.8, 7.1, 4.1, 3.9, 3.8, 3.6, 4.4],
};

const lectureStudentScore = (
  chapterScore: number,
  lectureNumber: number,
  studentIndex: number,
) =>
  formatScore(
    chapterScore + (((lectureNumber * 3 + studentIndex * 5) % 7) - 3) * 0.45,
  );

export const ANALYTICS_WEAKEST_TOPICS = {
  label: 'WEAKEST TOPICS',
};

export const getWeakestTopics = (chapterName: string) =>
  WEAKEST_TOPICS_BY_CHAPTER[chapterName] ?? [];

export const getStudentsUnderstanding = (
  chapterName: string,
  lectureNumber: number | null,
) => {
  const chapterScores = CHAPTER_STUDENT_SCORES[chapterName] ?? [];
  const students = CLASS_STUDENTS.flatMap((name, index) => {
    const chapterScore = chapterScores[index];
    if (chapterScore == null) return [];

    return [
      {
        name,
        score:
          lectureNumber == null
            ? formatScore(chapterScore)
            : lectureStudentScore(chapterScore, lectureNumber, index),
      },
    ];
  });
  const ranked = [...students].sort(
    (left, right) => Number(right.score) - Number(left.score),
  );

  return {
    top: ranked.slice(0, 3),
    bottom: ranked.slice(-3).reverse(),
  };
};

export const ANALYTICS_STUDENTS_UNDERSTANDING = {
  label: 'STUDENTS · UNDERSTANDING',
};
