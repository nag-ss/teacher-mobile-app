import type { PrepClassIconTone, PrepClassRowIcon } from '@/demoData/prepClassDemoData';

export type LiveClassRowIcon = PrepClassRowIcon | 'sidebarStudent360';

export type LiveClassRowDemo = {
  id?: string;
  title: string;
  meta: string;
  icon: LiveClassRowIcon;
  tone?: PrepClassIconTone;
  action: 'sections' | 'send';
  trailing?: string;
  showCheck?: boolean;
  sent?: boolean;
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
  sentToast: 'Attendance sent to 48 tablets.',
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

export const LIVE_CLASS_END = {
  title: 'End the class now?',
  meta: '12 minutes early',
  body: "Nothing is running. You'll go to your reflection.",
  cancelLabel: 'Cancel',
  endLabel: 'End class',
};

export const LIVE_CLASS_REFLECT = {
  title: 'Reflect on lecture 5',
  meta: 'VIII-A · Splitting · signs · continues in the Reflection flow',
  question: 'Did you finish lecture 5?',
  options: ['Yes', 'Most of it', 'No'] as const,
  defaultOption: 'Most of it' as const,
  sections: '5 of 6 sections ticked · Summary not ticked',
  prefill:
    'Pre-filled from this class: quiz 61%, 31 of 46 notebooks had every step.',
  laterLabel: 'Later',
  continueLabel: 'Continue',
};

export const LIVE_CLASS_ENDING = {
  title: 'Class time is about to end',
  meta: 'VIII-A · ends 9:10',
  endLabel: 'End class',
  options: [
    { label: 'Extend 10 minutes', until: 'until 9:20' },
    { label: 'Extend 30 minutes', until: 'until 9:40' },
    { label: 'Extend to the next period', until: 'until 10:00 · free period' },
  ],
};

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
  sentToast: 'Quiz 1 sent to 46 students.',
};

export const LIVE_QUIZ_END = {
  title: 'End Quiz 1 now?',
  meta: '18 of 46 done · 4:20 left',
  body: 'It ends for everyone. Unfinished answers are marked as they are.',
  cancelLabel: 'Cancel',
  endLabel: 'End quiz',
};

export const LIVE_ATTENDANCE_EVERYONE = {
  title: 'Students',
  pill: 'Splitting · signs',
  subtitle: 'VIII-A · Attendance open · 43 of 48 present',
};

export const LIVE_STUDENTS_ROSTER = {
  title: 'Students',
  pill: 'VIII-A · lecture 5',
  subtitle: '48 students',
};

export const liveAttendanceFill =
  `${(LIVE_ATTENDANCE.present / LIVE_ATTENDANCE.total) * 100}%` as `${number}%`;

export const liveQuizFill =
  `${(LIVE_QUIZ.done / LIVE_QUIZ.total) * 100}%` as `${number}%`;

export const LIVE_NOTEBOOK = {
  title: 'Worked example check',
  sentToast: 'Worked example check sent to 46 students.',
  kind: 'Notebook Check',
  submitted: 12,
  total: 46,
  submittedLabel: '12 of 46 submitted',
  closes: 'closes on its own',
  statusLabel: 'Checking',
  doneMeta: 'Done 9:02 · 31 of 46 have every step',
  resultsLabel: 'Results',
};

export const liveNotebookFill =
  `${(LIVE_NOTEBOOK.submitted / LIVE_NOTEBOOK.total) * 100}%` as `${number}%`;

export const LIVE_NOTEBOOK_DETAIL = {
  title: 'Worked example check · live',
  sent: 'Sent 8:54',
  done: 12,
  ofSubmitted: 'of 46 submitted',
  closes: 'Closes on its own when everyone has submitted',
  checkedLabel: 'CHECKED SO FAR',
  score: '6.1',
  scoreSuffix: '/10',
  average: 'average of the 9 checked',
  resultsButton: 'See results so far',
  checkingDone: false,
  closed: false,
};

export const LIVE_NOTEBOOK_RESULTS = {
  title: 'Worked example check · results',
  done: 'Done 9:02',
  score: '6.3',
  scoreSuffix: '/10',
  summary: 'average · 46 notebooks',
  section: 'NOTE-TAKING SCORE · OUT OF 10',
  tapRange: 'Tap a range',
  averageLabel: 'Average 6.3',
  averageScore: 6.3,
  maxScore: 10,
  curveMean: 7.15,
  curveSigma: 2.6,
  ranges: ['0-2', '3-4', '5-6', '7-8', '9-10'],
  tapHint: 'Tap a range to see how those students did.',
  topLabel: 'TOP',
  helpLabel: 'NEEDS HELP',
  top: [
    { name: 'Aarav R.', score: '10/10' },
    { name: 'Divya M.', score: '10/10' },
  ],
  help: [
    { name: 'Gayatri V.', score: '2/10' },
    { name: 'Lohith R.', score: '1/10' },
  ],
  seeAllLabel: 'See all 46 notebooks',
};

export const LIVE_NOTEBOOK_CHECK = {
  check: 'Worked example check',
  marksSuffix: '/ 10',
  kind: 'note-taking',
  submitted: 'submitted 8:59',
  notebook: 'Open Note Book',
  student360: 'Open in Student 360',
};

export const LIVE_NOTEBOOK_EVERYONE = {
  title: 'Worked example check · everyone',
  pill: 'VIII-A · lecture 5',
  subtitle: 'Done 9:02 · 46 notebooks · average 6.3/10',
};

export const LIVE_NOTEBOOK_STUDENTS = {
  helpLabel: 'Needs help',
  highLabel: '8+',
  midLabel: '5–7',
  lowLabel: 'Below 5',
  footer: 'Sorted by score · tap a student to see their notebook',
  students: [
    { name: 'Aarav R.', score: 10 },
    { name: 'Divya M.', score: 10 },
    { name: 'Karthik A.', score: 9 },
    { name: 'Nikhil J.', score: 9 },
    { name: 'Ravi S.', score: 9 },
    { name: 'Bhavya K.', score: 8 },
    { name: 'Lakshmi C.', score: 8 },
    { name: 'Deepika S.', score: 7 },
    { name: 'Jahnavi D.', score: 7 },
    { name: 'Meghana L.', score: 7 },
    { name: 'Rahul P.', score: 7 },
    { name: 'Varun R.', score: 7 },
    { name: 'Abhinav R.', score: 7 },
    { name: 'Ananya N.', score: 6 },
    { name: 'Gautham V.', score: 6 },
    { name: 'Keerthi R.', score: 6 },
    { name: 'Nithya R.', score: 6 },
    { name: 'Riya M.', score: 6 },
    { name: 'Charan P.', score: 5 },
    { name: 'Uma A.', score: 5 },
    { name: 'Zoya J.', score: 5 },
    { name: 'Jayesh D.', score: 5 },
    { name: 'Ishaan G.', score: 4 },
    { name: 'Vaishnavi C.', score: 3 },
    { name: 'Gayatri V.', score: 2 },
    { name: 'Lohith R.', score: 1 },
  ],
};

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

export const LIVE_QUIZ_EVERYONE = {
  title: 'Quiz 1 · everyone',
  pill: 'VIII-A · lecture 5',
  subtitle: 'Ended 8:52 · 46 sat · 20 marks · average 61%',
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
    { id: 'Q7', label: '…', value: 100, tone: 'pending' as const },
    { id: 'Q8', label: '…', value: 100, tone: 'pending' as const },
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

export const LIVE_NOTEBOOK_PAGE = {
  suffix: 'notebook',
  meta: 'Page 14 · today 8:44 · read-only',
  prev: 'Page 13',
  next: 'Page 15',
  student360: 'Open in Student 360',
  close: 'Close',
};

export const LIVE_QUIZ_PANEL = {
  quiz: 'Quiz 1',
  status: 'present',
  marksSuffix: '/ 20 marks',
  submitted: 'Submitted 8:49',
  right: 'Right',
  wrong: 'Wrong',
  part: 'Part',
  notebook: 'Open notebook',
  student360: 'Open in Student 360',
  questions: [
    { id: 'Q1', kind: 'Objective', max: 2 },
    { id: 'Q2', kind: 'Objective', max: 2 },
    { id: 'Q3', kind: 'Objective', max: 2 },
    { id: 'Q4', kind: 'Objective', max: 2 },
    { id: 'Q5', kind: 'Objective', max: 2 },
    { id: 'Q6', kind: 'Objective', max: 2 },
    { id: 'Q7', kind: 'Subjective', max: 4 },
    { id: 'Q8', kind: 'Subjective', max: 4 },
  ],
};

export const LIVE_QUIZ_STUDENTS = {
  helpLabel: 'Needs help',
  highLabel: '17+',
  midLabel: '10-16',
  lowLabel: 'Below 10',
  footer: 'Sorted by marks · tap a student for their answers',
  students: [
    { name: 'Aarav R.', score: 20 },
    { name: 'Divya M.', score: 20 },
    { name: 'Karthik A.', score: 20 },
    { name: 'Nikhil J.', score: 19 },
    { name: 'Ravi S.', score: 19 },
    { name: 'Tejas D.', score: 19 },
    { name: 'Lakshmi C.', score: 16 },
    { name: 'Pranav N.', score: 16 },
    { name: 'Sai V.', score: 16 },
    { name: 'Varun R.', score: 15 },
    { name: 'Abhinav R.', score: 15 },
    { name: 'Farhan M.', score: 15 },
    { name: 'Deepika S.', score: 14 },
    { name: 'Kavya A.', score: 14 },
    { name: 'Rohit J.', score: 14 },
    { name: 'Jahnavi D.', score: 13 },
    { name: 'Meghana L.', score: 13 },
    { name: 'Rahul P.', score: 13 },
    { name: 'Riya M.', score: 9 },
    { name: 'Uma A.', score: 9 },
    { name: 'Zoya J.', score: 9 },
    { name: 'Esha S.', score: 8 },
    { name: 'Jayesh D.', score: 8 },
    { name: 'Pallavi L.', score: 8 },
    { name: 'Charan P.', score: 7 },
    { name: 'Ishaan G.', score: 7 },
  ],
};

export const liveQuizDetailFill =
  `${(LIVE_QUIZ_DETAIL.done / LIVE_QUIZ_DETAIL.total) * 100}%` as `${number}%`;

export type LiveStudent = {
  name: string;
  present: boolean;
};

export const LIVE_STUDENTS = {
  allLabel: 'All',
  absentLabel: 'Not present',
  presentLabel: 'Present',
  notYetLabel: 'Not yet',
  footer: 'Tap a student for their results · tap a Not yet student to mark present',
  markedPresent: 'marked present.',
  students: [
    { name: 'Aarav R.', present: true },
    { name: 'Ananya N.', present: true },
    { name: 'Bhavya K.', present: true },
    { name: 'Charan P.', present: false },
    { name: 'Deepika S.', present: true },
    { name: 'Divya M.', present: true },
    { name: 'Gautham V.', present: true },
    { name: 'Harini T.', present: false },
    { name: 'Ishaan G.', present: true },
    { name: 'Jahnavi D.', present: true },
    { name: 'Karthik A.', present: true },
    { name: 'Keerth R.', present: true },
    { name: 'Lakshmi C.', present: false },
    { name: 'Manoj B.', present: true },
    { name: 'Meghana L.', present: true },
    { name: 'Nikhil J.', present: true },
    { name: 'Nithya R.', present: true },
    { name: 'Pranav N.', present: true },
    { name: 'Pooja K.', present: true },
    { name: 'Rahul P.', present: false },
    { name: 'Ravi S.', present: true },
    { name: 'Riya M.', present: true },
    { name: 'Sai V.', present: true },
    { name: 'Sneha T.', present: true },
    { name: 'Srinidhi G.', present: true },
    { name: 'Tejas D.', present: true },
    { name: 'Uma A.', present: false },
    { name: 'Varun R.', present: true },
  ] satisfies LiveStudent[],
};
