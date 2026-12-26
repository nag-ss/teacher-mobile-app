export const ANALYTICS_UNDERSTANDING = {
  label: 'HOW IS MY CLASS DOING · UNDERSTANDING',
  score: '6.1',
  max: '/10',
  delta: '0.3 from last week',
  meta: '4 lectures · all Factorisation',
  lectures: ['L17', 'L18', 'L19', 'L20'],
  trend: [6.2, 5.9, 6.05, 6.15],
  metrics: [
    { label: 'Quiz', value: '6.1' },
    { label: 'Note-taking', value: '6.8' },
    { label: 'Homework', value: '6.9' },
    { label: 'Practice', value: '5.8' },
  ],
};

export const ANALYTICS_CHAPTERS = {
  label: 'WHAT ARE THEY STRUGGLING WITH · CHAPTERS & GAPS',
  chapters: [
    { name: 'Numbers', score: '7.8' },
    { name: 'Algebraic expressions', score: '7.1' },
    { name: 'Factorisation', score: '5.4' },
    { name: 'Linear equations' },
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
