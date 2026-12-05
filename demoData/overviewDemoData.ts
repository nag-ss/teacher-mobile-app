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
