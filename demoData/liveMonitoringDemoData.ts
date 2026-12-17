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
  countedByTask: 46,
  hint: 'Students tap “I’m present” on their tablet',
  countedMeta: 'Students who submit a task count as present',
  status: 'NOT YET · TAP TO MARK PRESENT',
  everyone: 'Everyone',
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

export const liveAttendanceFill =
  `${(LIVE_ATTENDANCE.present / LIVE_ATTENDANCE.total) * 100}%` as `${number}%`;
