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

export const QUIZ_VIEW_NAV = {
  objectiveCount: 6,
  subjectiveCount: 2,
};

export const isQuizQuestionEdited = (
  current: QuizViewQuestionDemo,
  original: QuizViewQuestionDemo,
) =>
  current.question.trim() !== original.question.trim() ||
  current.correctId !== original.correctId ||
  current.options.some((o, i) => o.text !== original.options[i]?.text);

export const QUIZ_VIEW_QUESTIONS: QuizViewQuestionDemo[] = [
  {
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
  },
  {
    question: 'Factorise \\(x^2 - 5x + 6\\).',
    options: [
      { id: 'a', text: '\\((x - 2)(x - 3)\\)' },
      { id: 'b', text: '\\((x + 2)(x + 3)\\)' },
      { id: 'c', text: '\\((x - 1)(x - 6)\\)' },
      { id: 'd', text: '\\((x + 1)(x - 6)\\)' },
    ],
    correctId: 'a',
    explanation: '\\(2 \\times 3 = 6\\) and \\(2 + 3 = 5\\).',
    typeLabel: 'Objective',
    marks: 2,
  },
];

export const QUIZ_EDIT_QUESTION_CONTEXT = {
  topicLabel: 'Factorisation',
  lectureLabel: 'lecture 5',
};
