import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  QUIZ_VIEW_HEADER,
  QUIZ_VIEW_META,
  QUIZ_VIEW_NAV,
  QUIZ_VIEW_QUESTIONS,
  type QuizViewHeaderDemo,
  type QuizViewMetaDemo,
  type QuizViewQuestionDemo,
  isQuizQuestionEdited,
} from '@/demoData/quizViewDemoData';

const cloneQuestions = (
  questions: QuizViewQuestionDemo[],
): QuizViewQuestionDemo[] =>
  questions.map((q) => ({
    ...q,
    options: q.options.map((o) => ({ ...o })),
  }));

type QuizViewState = {
  header: QuizViewHeaderDemo;
  meta: QuizViewMetaDemo;
  nav: typeof QUIZ_VIEW_NAV;
  /** Baseline from API / demo — used for “Edited by you” */
  originalQuestions: QuizViewQuestionDemo[];
  /** Working copy teachers edit */
  questions: QuizViewQuestionDemo[];
  selectedIndex: number;
};

const initialState: QuizViewState = {
  header: { ...QUIZ_VIEW_HEADER },
  meta: { ...QUIZ_VIEW_META },
  nav: { ...QUIZ_VIEW_NAV },
  originalQuestions: cloneQuestions(QUIZ_VIEW_QUESTIONS),
  questions: cloneQuestions(QUIZ_VIEW_QUESTIONS),
  selectedIndex: 0,
};

const quizViewSlice = createSlice({
  name: 'quizView',
  initialState,
  reducers: {
    /** Replace quiz from API (or demo reload). */
    setQuizView: (
      state,
      action: PayloadAction<{
        header?: QuizViewHeaderDemo;
        meta?: QuizViewMetaDemo;
        nav?: typeof QUIZ_VIEW_NAV;
        questions: QuizViewQuestionDemo[];
      }>,
    ) => {
      const { header, meta, nav, questions } = action.payload;
      if (header) state.header = header;
      if (meta) state.meta = meta;
      if (nav) state.nav = nav;
      state.originalQuestions = cloneQuestions(questions);
      state.questions = cloneQuestions(questions);
      state.selectedIndex = 0;
    },
    setSelectedQuestionIndex: (state, action: PayloadAction<number>) => {
      const index = action.payload;
      if (index >= 0 && index < state.questions.length) {
        state.selectedIndex = index;
      }
    },
    updateQuestion: (
      state,
      action: PayloadAction<{
        index: number;
        question: QuizViewQuestionDemo;
      }>,
    ) => {
      const { index, question } = action.payload;
      if (index < 0 || index >= state.questions.length) return;
      state.questions[index] = {
        ...question,
        options: question.options.map((o) => ({ ...o })),
      };
    },
    resetQuizView: () => initialState,
  },
});

export const {
  setQuizView,
  setSelectedQuestionIndex,
  updateQuestion,
  resetQuizView,
} = quizViewSlice.actions;

export const selectQuizView = (state: { quizView: QuizViewState }) =>
  state.quizView;

export const selectSelectedQuestion = (state: { quizView: QuizViewState }) => {
  const { questions, selectedIndex } = state.quizView;
  return questions[selectedIndex] ?? null;
};

export const selectOriginalQuestion = (state: { quizView: QuizViewState }) => {
  const { originalQuestions, selectedIndex } = state.quizView;
  return originalQuestions[selectedIndex] ?? null;
};

export const selectQuestionEditedAt =
  (index: number) => (state: { quizView: QuizViewState }) => {
    const current = state.quizView.questions[index];
    const original = state.quizView.originalQuestions[index];
    if (!current || !original) return false;
    return isQuizQuestionEdited(current, original);
  };

export default quizViewSlice.reducer;
