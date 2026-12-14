export type QuizViewOptionDemo = {
  id: string;
  text: string;
};

export type QuizViewQuestionDemo = {
  question: string;
  options: QuizViewOptionDemo[];
  correctId: string;
  explanation: string;
  typeLabel: string;
  marks: number;
};

export type QuizViewHeaderDemo = {
  title: string;
  pillText: string;
  subtitle: string;
};

export type QuizViewMetaDemo = {
  metaText: string;
};

export const QUIZ_VIEW_HEADER: QuizViewHeaderDemo = {
  title: 'Quiz',
  pillText: 'Factorisation · lecture 5',
  subtitle: 'Splitting · signs · VIII-A · 6 objective · 2 subjective',
};

export const QUIZ_VIEW_META: QuizViewMetaDemo = {
  metaText: 'Moderate · 10 min · 20 marks',
};

export const QUIZ_VIEW_QUESTION: QuizViewQuestionDemo = {
  question: 'Factorise \\(x^2 + 7x + 12\\).',
  options: [
    { id: 'a', text: '\\((x + 3)(x + 4)\\)' },
    { id: 'b', text: '\\((x - 3)(x - 4)\\)' },
    { id: 'c', text: '\\((x + 2)(x + 6)\\)' },
    { id: 'd', text: '\\((x + 1)(x + 12)\\)' },
  ],
  correctId: 'a',
  explanation: '\\(3 \\times 4 = 12\\) and \\(3 + 4 = 7\\).',
  typeLabel: 'Objective',
  marks: 2,
};

export const QUIZ_EDIT_QUESTION_CONTEXT = {
  topicLabel: 'Factorisation',
  lectureLabel: 'lecture 5',
};
