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
  /** Link to the PDF, for documents. */
  url?: string;
};

export type PrepClassData = {
  topic: string;
  duration: string;
  breakdown: string;
  items: PrepClassItem[];
};

export const PREP_CLASS_DATA: PrepClassData = {
  topic: 'Splitting · signs',
  duration: '50 min',
  breakdown: 'Teaching 40 · Quiz 10',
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
      meta: '6 objective, 2 subjective · Moderate · 10 min',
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
