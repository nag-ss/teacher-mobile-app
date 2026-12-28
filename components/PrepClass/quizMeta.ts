type QuizMeta = {
  objective: number;
  subjective: number;
  difficulty: string;
  minutes: number;
};

/** The line under a quiz in the class list, e.g. "2 objective · Moderate · 10 min". */
export const getQuizMeta = ({
  objective,
  subjective,
  difficulty,
  minutes,
}: QuizMeta) => {
  const counts = [
    objective > 0 && `${objective} objective`,
    subjective > 0 && `${subjective} subjective`,
  ].filter(Boolean);
  return `${counts.join(', ') || 'No questions'} · ${difficulty} · ${minutes} min`;
};
