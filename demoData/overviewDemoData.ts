export type ClassSummarySegment = {
  text: string;
  bold?: boolean;
};

export type ClassSummaryDemo = {
  classId: string;
  title: string;
  segments: ClassSummarySegment[];
  actionLabel: string;
};

export const DEMO_CLASS_SUMMARIES: ClassSummaryDemo[] = [
  {
    classId: '1',
    title: 'SuperSlate summary',
    segments: [
      { text: 'Signs are the class-wide weak spot: ' },
      { text: '18 of 48', bold: true },
      { text: ' slipped on Monday. ' },
      { text: 'Dev, Rohan and Aisha', bold: true },
      { text: ' dropped this week.' },
    ],
    actionLabel: 'Add to next lecture',
  },
  {
    classId: '2',
    title: 'SuperSlate summary',
    segments: [
      { text: 'Congruence proofs need a push: ' },
      { text: '12 of 42', bold: true },
      { text: ' missed the last check. ' },
      { text: 'Meera and Kabir', bold: true },
      { text: ' need a follow-up.' },
    ],
    actionLabel: 'Add to next lecture',
  },
  {
    classId: '3',
    title: 'SuperSlate summary',
    segments: [
      { text: 'Velocity graphs are shaky: ' },
      { text: '9 of 36', bold: true },
      { text: ' mixed up slope. ' },
      { text: 'Ananya and Farhan', bold: true },
      { text: ' slipped this week.' },
    ],
    actionLabel: 'Add to next lecture',
  },
  {
    classId: '4',
    title: 'SuperSlate summary',
    segments: [
      { text: 'Balance equations lagging: ' },
      { text: '14 of 40', bold: true },
      { text: ' needed a redo. ' },
      { text: 'Ishaan, Diya and Zoya', bold: true },
      { text: ' dropped this week.' },
    ],
    actionLabel: 'Add to next lecture',
  },
  {
    classId: '5',
    title: 'SuperSlate summary',
    segments: [
      { text: 'Trig ratios need review: ' },
      { text: '11 of 45', bold: true },
      { text: ' swapped sin and cos. ' },
      { text: 'Riya and Aarav', bold: true },
      { text: ' need support.' },
    ],
    actionLabel: 'Add to next lecture',
  },
];

export const getClassSummaryForClass = (
  classId: string,
): ClassSummaryDemo =>
  DEMO_CLASS_SUMMARIES.find((summary) => summary.classId === classId) ||
  DEMO_CLASS_SUMMARIES[0];

export type ClassTodoKind = 'reflect' | 'prep';

export type ClassTodoDemo = {
  id: string;
  classId: string;
  kind: ClassTodoKind;
  title: string;
  meta: string;
  actionLabel: string;
  badgeLabel?: string;
};

export const DEMO_CLASS_TODOS: ClassTodoDemo[] = [
  {
    id: '1-reflect',
    classId: '1',
    kind: 'reflect',
    title: 'Reflect on lecture 4',
    meta: 'Splitting the middle term · Mon 15 · open until Thu 8:20',
    actionLabel: 'Reflect',
  },
  {
    id: '1-prep',
    classId: '1',
    kind: 'prep',
    title: 'Prep lecture 5',
    meta: 'Splitting · signs · Thu 8:20',
    actionLabel: 'Prep class',
    badgeLabel: 'Unpreped',
  },
  {
    id: '4-reflect',
    classId: '4',
    kind: 'reflect',
    title: 'Reflect on lecture 4',
    meta: 'Splitting the middle term · Mon 15 · open until Thu 8:20',
    actionLabel: 'Reflect',
  },
  {
    id: '5-prep',
    classId: '5',
    kind: 'prep',
    title: 'Prep lecture 2',
    meta: 'Sin & Cos · Today 14:30',
    actionLabel: 'Prep class',
    badgeLabel: 'Unpreped',
  },
];

export const getClassTodosForClass = (classId: string): ClassTodoDemo[] =>
  DEMO_CLASS_TODOS.filter((todo) => todo.classId === classId);

export type ClassPlanDemo = {
  classId: string;
  topicLabel: string;
  taughtLabel: string;
  progress: number;
  chaptersDoneLabel: string;
};

export const DEMO_CLASS_PLANS: ClassPlanDemo[] = [
  {
    classId: '1',
    topicLabel: 'Factorisation · lecture 5 of 8',
    taughtLabel: '20 of 57 taught',
    progress: 20 / 57,
    chaptersDoneLabel: '2 of 8 chapters done',
  },
  {
    classId: '2',
    topicLabel: 'Congruence · lecture 4 of 6',
    taughtLabel: '40 of 52 taught',
    progress: 40 / 52,
    chaptersDoneLabel: '3 of 6 chapters done',
  },
  {
    classId: '3',
    topicLabel: 'Velocity · lecture 9 of 12',
    taughtLabel: '18 of 45 taught',
    progress: 18 / 45,
    chaptersDoneLabel: '4 of 10 chapters done',
  },
  {
    classId: '4',
    topicLabel: 'Remainder theorem · lecture 5 of 5',
    taughtLabel: '57 of 57 taught',
    progress: 1,
    chaptersDoneLabel: '8 of 8 chapters done',
  },
  {
    classId: '5',
    topicLabel: 'Sin & Cos · lecture 2 of 8',
    taughtLabel: '12 of 40 taught',
    progress: 12 / 40,
    chaptersDoneLabel: '1 of 6 chapters done',
  },
];

export const getClassPlanForClass = (classId: string): ClassPlanDemo =>
  DEMO_CLASS_PLANS.find((plan) => plan.classId === classId) ||
  DEMO_CLASS_PLANS[0];
