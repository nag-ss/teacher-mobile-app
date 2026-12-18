export type LiveActivityKind = 'quiz' | 'notebook' | 'attendance' | 'other';

export type LiveClassSelectInfo = {
  kind: LiveActivityKind;
  sent: boolean;
};
