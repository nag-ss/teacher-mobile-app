import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  QUIZ_VIEW_HEADER,
  QUIZ_VIEW_META,
  QUIZ_VIEW_NAV,
  QUIZ_VIEW_QUESTIONS,
  QUIZ_VIEW_SETTINGS,
  type QuizSettings,
  type QuizViewHeaderDemo,
  type QuizViewMetaDemo,
  type QuizViewQuestionDemo,
  isSubjectiveQuestion,
  makeBlankQuestion,
} from '@/demoData/quizViewDemoData';

const cloneQuestions = (
  questions: QuizViewQuestionDemo[],
): QuizViewQuestionDemo[] =>
  questions.map((q) => ({
    ...q,
    options: q.options.map((o) => ({ ...o })),
  }));

const syncNavAndHeader = (state: QuizViewState) => {
  const objectiveCount = state.questions.filter((q) => !isSubjectiveQuestion(q))
    .length;
  const subjectiveCount = state.questions.filter(isSubjectiveQuestion).length;
  state.nav.objectiveCount = objectiveCount;
  state.nav.subjectiveCount = subjectiveCount;

  const base = state.header.subtitle
    .replace(/\s*·\s*\d+\s*objective/gi, '')
    .replace(/\s*·\s*\d+\s*subjective/gi, '')
    .trim();
  let counts = `${objectiveCount} objective`;
  if (subjectiveCount > 0) counts += ` · ${subjectiveCount} subjective`;
  state.header.subtitle = `${base} · ${counts}`;
};

type QuizViewState = {
  header: QuizViewHeaderDemo;
  meta: QuizViewMetaDemo;
  nav: typeof QUIZ_VIEW_NAV;
  settings: QuizSettings;
  originalQuestions: QuizViewQuestionDemo[];
  questions: QuizViewQuestionDemo[];
  selectedIndex: number;
};

const initialState: QuizViewState = {
  header: { ...QUIZ_VIEW_HEADER },
  meta: { ...QUIZ_VIEW_META },
  nav: { ...QUIZ_VIEW_NAV },
  settings: { ...QUIZ_VIEW_SETTINGS },
  originalQuestions: cloneQuestions(QUIZ_VIEW_QUESTIONS),
  questions: cloneQuestions(QUIZ_VIEW_QUESTIONS),
  selectedIndex: 0,
};

const quizViewSlice = createSlice({
  name: 'quizView',
  initialState,
  reducers: {
    setQuizView: (
      state,
      action: PayloadAction<{
        header?: QuizViewHeaderDemo;
        meta?: QuizViewMetaDemo;
        nav?: typeof QUIZ_VIEW_NAV;
        settings?: QuizSettings;
        questions: QuizViewQuestionDemo[];
      }>,
    ) => {
      const { header, meta, nav, settings, questions } = action.payload;
      if (header) state.header = header;
      if (meta) state.meta = meta;
      if (nav) state.nav = nav;
      if (settings) state.settings = settings;
      state.originalQuestions = cloneQuestions(questions);
      state.questions = cloneQuestions(questions);
      state.selectedIndex = 0;
      syncNavAndHeader(state);
    },
    updateQuizSettings: (state, action: PayloadAction<QuizSettings>) => {
      state.settings = action.payload;
      state.meta.metaText = state.meta.metaText.replace(
        /Easy|Moderate|Hard/,
        action.payload.difficulty,
      );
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
      syncNavAndHeader(state);
    },
    addQuestion: (
      state,
      action: PayloadAction<{ typeLabel?: 'Objective' | 'Subjective' }>,
    ) => {
      const typeLabel = action.payload?.typeLabel ?? 'Subjective';
      const blank = makeBlankQuestion(typeLabel);
      state.questions.push({
        ...blank,
        options: blank.options.map((o) => ({ ...o })),
      });
      state.originalQuestions.push({
        ...blank,
        options: blank.options.map((o) => ({ ...o })),
      });
      state.selectedIndex = state.questions.length - 1;
      state.meta.metaText = state.meta.metaText.replace(
        /(\d+)\s*min/i,
        (_, n) => `${Number(n) + 1} min`,
      );
      syncNavAndHeader(state);
    },
    deleteQuestion: (state, action: PayloadAction<{ index: number }>) => {
      const { index } = action.payload;
      if (index < 0 || index >= state.questions.length) return;
      state.questions.splice(index, 1);
      if (index < state.originalQuestions.length) {
        state.originalQuestions.splice(index, 1);
      }

      state.meta.metaText = state.meta.metaText.replace(
        /(\d+)\s*min/i,
        (_, n) => `${Math.max(1, Number(n) - 1)} min`,
      );

      syncNavAndHeader(state);

      if (state.questions.length === 0) {
        state.selectedIndex = 0;
      } else if (state.selectedIndex >= state.questions.length) {
        state.selectedIndex = state.questions.length - 1;
      } else if (state.selectedIndex > index) {
        state.selectedIndex -= 1;
      }
    },
  },
});

export const {
  setQuizView,
  updateQuizSettings,
  setSelectedQuestionIndex,
  updateQuestion,
  addQuestion,
  deleteQuestion,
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

export default quizViewSlice.reducer;
