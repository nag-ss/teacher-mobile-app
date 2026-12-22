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

export const ANALYTICS_CHAPTERS_GAPS = {
  label: 'WHAT ARE THEY STRUGGLING WITH · CHAPTERS & GAPS',
  chapters: [
    { name: 'Numbers', score: '7.8' },
    { name: 'Algebraic expressions', score: '7.1' },
    { name: 'Factorisation', score: '5.4' },
    { name: 'Linear equations' },
  ],
  topicsLabel: 'WEAKEST TOPICS',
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

export const ANALYTICS_WHO_NEEDS_ME = {
  label: 'WHO NEEDS ME',
  action: 'See all',
  count: '7',
  countLabel: 'students need attention',
  footer: 'Tap a student for Student 360',
  students: [
    { name: 'Divya M.', meta: 'Below 5 all term', score: '3.9', trend: 'steady' },
    { name: 'Lakshmi C.', meta: 'Dropped 1.8 in 3 lectures', score: '4.6', trend: 'down' },
    { name: 'Riya M.', meta: 'Missed 3 homeworks', score: '5.1', trend: 'steady' },
    { name: 'Yamini L.', meta: 'Below 5 all term', score: '4.4', trend: 'steady' },
    { name: 'Ishaan G.', meta: 'No practice for 9 days', score: '5.3', trend: 'down' },
    { name: 'Indu G.', meta: 'Dropped 1.5 in 3 lectures', score: '5.0', trend: 'down' },
    { name: 'Arjun P.', meta: 'Missed 2 quizzes', score: '4.7', trend: 'steady' },
  ],
};
