export type PrepClassRowIcon = 'lesson' | 'questionMark' | 'notebook' | 'sheet';
export type PrepClassIconTone = 'light' | 'dark' | 'outline';

export type PrepClassRowDemo = {
  title: string;
  meta: string;
  icon: PrepClassRowIcon;
  hint?: string;
  tone?: PrepClassIconTone;
  height?: number;
};

export type PrepClassHeaderDemo = {
  title: string;
  durationLabel: string;
  breakdownLabel: string;
};

export type PrepClassAddRowDemo = {
  title: string;
  hint: string;
};

export const PREP_CLASS_HEADER: PrepClassHeaderDemo = {
  title: 'The class',
  durationLabel: '50 min',
  breakdownLabel: ' · Teaching 40 · Quiz 10',
};

export const PREP_CLASS_ROWS: PrepClassRowDemo[] = [
  {
    title: 'Lesson page',
    meta: 'Factorising by splitting the middle term · 6 sections',
    hint: 'Starts with a signs recap · 7 students slipped on Monday',
    icon: 'lesson',
  },
  {
    title: 'Quiz',
    meta: '6 objective, 2 subjective · Moderate · 10 min',
    hint: 'Easier than Monday · last quiz averaged 58%',
    icon: 'questionMark',
    tone: 'dark',
  },
  {
    title: 'Worked example check',
    meta: 'Check the worked example is copied with each step',
    hint: 'Added because 12 notebooks missed it on Monday',
    icon: 'notebook',
  },
  {
    title: 'Formula sheet.pdf',
    meta: 'Generated · Formula sheet · 1 page',
    icon: 'sheet',
    tone: 'outline',
    height: 74,
  },
];

export const PREP_CLASS_ADD_ROW: PrepClassAddRowDemo = {
  title: 'Add',
  hint: 'quiz · Notebook Check · document',
};

export type PrepClassReadyFooterDemo = {
  helperText: string;
  buttonLabel: string;
};

export const PREP_CLASS_READY_FOOTER: PrepClassReadyFooterDemo = {
  helperText: 'Everything saves as you go. Tap when ready.',
  buttonLabel: 'Ready for class',
};
