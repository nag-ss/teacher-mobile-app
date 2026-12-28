/**
 * Demo data for the Prep Class screen, shaped like the API response we expect.
 * To go live, return `PrepClassData` from the API and delete `PREP_CLASS_DATA`.
 */
export type PrepClassItemType = 'lesson' | 'quiz' | 'notebook' | 'document';

export type PrepClassItem = {
  id: string;
  type: PrepClassItemType;
  title: string;
  /** Line under the title. */
  meta: string;
  /** Green suggestion line. */
  hint?: string;
  /** Time in minutes, for quizzes. */
  minutes?: number;
  /** Path of the PDF on the tablet, for documents. View is off without it. */
  url?: string;
};

export type PrepClassData = {
  topic: string;
  /** Length of the class in minutes. */
  durationMin: number;
  items: PrepClassItem[];
};

export const PREP_CLASS_DATA: PrepClassData = {
  topic: 'Splitting · signs',
  durationMin: 50,
  items: [
    {
      id: '1',
      type: 'lesson',
      title: 'Lesson page',
      meta: 'Factorising by splitting the middle term · 6 sections',
      hint: 'Starts with a signs recap · 7 students slipped on Monday',
    },
    {
      id: '2',
      type: 'quiz',
      title: 'Quiz',
      meta: '2 objective, 1 subjective · Moderate · 10 min',
      minutes: 10,
      hint: 'Easier than Monday · last quiz averaged 58%',
    },
    {
      id: '3',
      type: 'notebook',
      title: 'Worked example check',
      meta: 'Check the worked example is copied with each step',
      hint: 'Added because 12 notebooks missed it on Monday',
    },
    {
      id: '4',
      type: 'document',
      title: 'Formula sheet.pdf',
      meta: 'Generated · Formula sheet · 1 page',
    },
  ],
};
