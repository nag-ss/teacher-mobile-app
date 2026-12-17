import type { PrepClassIconTone, PrepClassRowIcon } from '@/demoData/prepClassDemoData';

export type LiveClassRowIcon = PrepClassRowIcon | 'sidebarStudent360';

export type LiveClassRowDemo = {
  title: string;
  meta: string;
  icon: LiveClassRowIcon;
  tone?: PrepClassIconTone;
  action: 'sections' | 'send';
  trailing?: string;
};

export const LIVE_CLASS_HEADER = {
  title: 'The class',
  meta: 'Send anything, whenever you’re ready',
  send: 'Send',
};

export const LIVE_CLASS_ADD_ROW = {
  title: 'Add',
  hint: 'quiz · Notebook Check · document',
};

export const LIVE_CLASS_ROWS: LiveClassRowDemo[] = [
  {
    title: 'Attendance',
    meta: 'Students tap “I’m present” on their tablet',
    icon: 'sidebarStudent360',
    action: 'send',
  },
  {
    title: 'Lesson page',
    meta: 'On the smart board · tick sections as you teach',
    icon: 'lesson',
    action: 'sections',
    trailing: '0 of 6 sections',
  },
  {
    title: 'Quiz 1',
    meta: '6 objective, 2 subjective · Moderate · 10 min · 20 marks',
    icon: 'questionMark',
    tone: 'dark',
    action: 'send',
  },
  {
    title: 'Worked example check',
    meta: 'Notebook Check · check the worked example is copied with each step',
    icon: 'notebook',
    action: 'send',
  },
  {
    title: 'Formula sheet.pdf',
    meta: 'Generated · Formula sheet · 1 page',
    icon: 'sheet',
    tone: 'outline',
    action: 'send',
  },
];

export const LIVE_ATTENDANCE = {
  title: 'Attendance',
  openUntil: 'Open until the class ends',
  present: 24,
  total: 48,
  hint: 'Students tap “I’m present” on their tablet',
  countedMeta: 'Students who submit a task count as present',
  status: 'NOT YET · TAP TO MARK PRESENT',
  everyone: 'Everyone',
  ofPresent: 'of 48 present',
  openMeta: '24 of 48 present ·',
  countedLabel: '46 of 48',
  openLabel: 'Open',
  students: [
    'Charan P.',
    'Harini T.',
    'Lakshmi C.',
    'Rahul P.',
    'Uma A.',
    'Yamini L.',
  ],
};

export const LIVE_EMPTY_DETAIL = {
  title: 'This class',
  started: 'Started 8:20',
  emptyTitle: 'Nothing sent yet',
  emptyBody:
    'Send attendance, a quiz, a Notebook Check or a document when you’re ready. What’s running shows here, then its results.',
};

export const LIVE_TIME_LEFT = '32:10 left';

export const LIVE_QUIZ = {
  title: 'Quiz 1',
  meta: '6 objective, 2 subjective · 20 marks',
  done: 18,
  total: 46,
  timeLeft: '4:20 left',
  endedMeta: 'Ended 8:52 · average 61%',
  doneLabel: '18 of 46 done',
  resultsLabel: 'Results',
  liveLabel: 'Live',
};

export const liveAttendanceFill =
  `${(LIVE_ATTENDANCE.present / LIVE_ATTENDANCE.total) * 100}%` as `${number}%`;

export const liveQuizFill =
  `${(LIVE_QUIZ.done / LIVE_QUIZ.total) * 100}%` as `${number}%`;

export const LIVE_QUIZ_DETAIL = {
  title: 'Quiz 1 · live',
  sent: 'Sent 8:42',
  done: 31,
  total: 46,
  ofDone: 'of 46 done',
  timeLeft: '2:05 left · ends for everyone at 8:52',
  resultsLabel: 'RESULTS SO FAR · 31 STUDENTS',
  note: 'Subjective answers are marked as they come in',
  endLabel: 'End quiz now',
  resultsButton: 'See results so far',
  seeAllLabel: 'See all 46 students',
  timeOver: false,
  students: [
    { name: 'Aarav R.', score: '20/20', tone: 'full' as const },
    { name: 'Bindu N.', score: '5/20', tone: 'low' as const },
    { name: 'Divya M.', score: '20/20', tone: 'full' as const },
    { name: 'Gayatri V.', score: '5/20', tone: 'low' as const },
    { name: 'Karthik A.', score: '20/20', tone: 'full' as const },
    { name: 'Lohith R.', score: '5/20', tone: 'low' as const },
  ],
};

export const LIVE_QUIZ_RESULTS = {
  title: 'Quiz 1 · results',
  ended: 'Ended 8:52',
  average: '61%',
  summary: 'average · 46 sat · 20 marks',
  section: 'RIGHT ANSWERS, QUESTION BY QUESTION',
  tapQuestion: 'Tap a question',
  tapHint: 'Tap a bar to see how students did on that question.',
  topLabel: 'TOP',
  helpLabel: 'NEEDS HELP',
  questions: [
    { id: 'Q1', label: '88%', value: 88 },
    { id: 'Q2', label: '41%', value: 41, tone: 'low' as const },
    { id: 'Q3', label: '79%', value: 79 },
    { id: 'Q4', label: '72%', value: 72 },
    { id: 'Q5', label: '48%', value: 48, tone: 'low' as const },
    { id: 'Q6', label: '83%', value: 83 },
    { id: 'Q7', label: '…', tone: 'pending' as const },
    { id: 'Q8', label: '…', tone: 'pending' as const },
  ],
  top: [
    { name: 'Aarav R.', score: '20/20' },
    { name: 'Divya M.', score: '20/20' },
  ],
  help: [
    { name: 'Gayatri V.', score: '5/20' },
    { name: 'Lohith R.', score: '5/20' },
  ],
};

export const liveQuizDetailFill =
  `${(LIVE_QUIZ_DETAIL.done / LIVE_QUIZ_DETAIL.total) * 100}%` as `${number}%`;
