type AnalyticsMetric = {
  label: string;
  value: string;
};

type AnalyticsLecture = {
  number: number;
  score: string;
  delta: string;
  metrics: AnalyticsMetric[];
};

export type AnalyticsChapter = {
  name: string;
  score?: string;
  lectures: AnalyticsLecture[];
};

const METRIC_LABELS = ['Quiz', 'Note-taking', 'Homework', 'Practice'] as const;

const toScore = (value: number) =>
  Math.min(10, Math.max(1, value)).toFixed(1);

const lectureScore = (chapterScore: number, number: number) =>
  Number(toScore(chapterScore + ((number * 3) % 7) * 0.1 - 0.3));

const makeLectures = (count: number, chapterScore: number): AnalyticsLecture[] =>
  Array.from({ length: count }, (_, index) => {
    const number = index + 1;
    const score = lectureScore(chapterScore, number);
    const previous = number === 1 ? score : lectureScore(chapterScore, number - 1);

    return {
      number,
      score: score.toFixed(1),
      delta: `${Math.abs(score - previous).toFixed(1)} from last lecture`,
      metrics: METRIC_LABELS.map((label, metricIndex) => ({
        label,
        value: toScore(score + (metricIndex - 1.5) * 0.2),
      })),
    };
  });

const average = (values: number[]) =>
  (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1);

export const getChapterUnderstanding = (chapter: AnalyticsChapter) => {
  if (!chapter.lectures.length) {
    return {
      score: '—',
      delta: 'Not taught yet',
      meta: chapter.name,
      metrics: METRIC_LABELS.map((label) => ({ label, value: '—' })),
    };
  }

  return {
    score: chapter.score ?? '—',
    delta: '0.3 from last week',
    meta: `${chapter.lectures.length} lectures · ${chapter.name}`,
    metrics: METRIC_LABELS.map((label) => ({
      label,
      value: average(
        chapter.lectures.map((lecture) =>
          Number(
            lecture.metrics.find((metric) => metric.label === label)?.value,
          ),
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
    delta: lecture.delta,
    meta: `Lecture ${lecture.number} · ${chapter.name}`,
    metrics: lecture.metrics,
  };
};

export const ANALYTICS_UNDERSTANDING = {
  label: 'HOW IS MY CLASS DOING · UNDERSTANDING',
  max: '/10',
};

export const ANALYTICS_CHAPTERS = {
  chapters: [
    { name: 'Numbers', score: '7.8', lectures: makeLectures(30, 7.8) },
    {
      name: 'Algebraic expressions',
      score: '7.1',
      lectures: makeLectures(30, 7.1),
    },
    { name: 'Factorisation', score: '5.4', lectures: makeLectures(30, 5.4) },
    { name: 'Linear equations', lectures: [] },
  ],
};

export const ANALYTICS_WEAKEST_TOPICS = {
  label: 'WEAKEST TOPICS',
  topics: [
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

export const ANALYTICS_STUDENTS_UNDERSTANDING = {
  label: 'STUDENTS · UNDERSTANDING',
  top: [
    { name: 'Rohit J.', score: '9.3' },
    { name: 'Pallavi L.', score: '9.2' },
    { name: 'Naveen B.', score: '9.1' },
  ],
  bottom: [
    { name: 'Divya M.', score: '3.8' },
    { name: 'Aarav R.', score: '3.9' },
    { name: 'Ananya N.', score: '4.1' },
  ],
  homework: {
    title: 'Homework · Splitting · signs',
    meta: 'Lecture 5 · due Tue 8 Dec',
    done: 12,
    total: 48,
  },
};
