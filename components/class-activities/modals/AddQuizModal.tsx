import React, { useEffect, useState } from 'react';
import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';

export type QuizDifficulty = 'Easy' | 'Moderate' | 'Hard';

export type NewQuizSettings = {
  objective: number;
  subjective: number;
  difficulty: QuizDifficulty;
  timeMin: number;
  totalMarks: number;
};

type AddQuizModalProps = {
  show: boolean;
  subtitle?: string;
  onCancel?: () => void;
  onCreate?: (settings: NewQuizSettings) => void;
};

const DIFFICULTIES: QuizDifficulty[] = ['Easy', 'Moderate', 'Hard'];

const DEFAULTS: NewQuizSettings = {
  objective: 1,
  subjective: 0,
  difficulty: 'Easy',
  timeMin: 2,
  totalMarks: 5,
};

const Stepper = ({
  value,
  onDecrement,
  onIncrement,
}: {
  value: string;
  onDecrement: () => void;
  onIncrement: () => void;
}) => (
  <View style={styles.stepper}>
    <Pressable onPress={onDecrement} hitSlop={8} style={styles.stepperHit}>
      <Text style={styles.stepperBtn}>−</Text>
    </Pressable>
    <Text style={styles.stepperValue}>{value}</Text>
    <Pressable onPress={onIncrement} hitSlop={8} style={styles.stepperHit}>
      <Text style={styles.stepperBtn}>+</Text>
    </Pressable>
  </View>
);

const AddQuizModal = ({
  show,
  subtitle = 'Live class · Splitting · signs',
  onCancel,
  onCreate,
}: AddQuizModalProps) => {
  const [objective, setObjective] = useState(DEFAULTS.objective);
  const [subjective, setSubjective] = useState(DEFAULTS.subjective);
  const [difficulty, setDifficulty] = useState<QuizDifficulty>(DEFAULTS.difficulty);
  const [timeMin, setTimeMin] = useState(DEFAULTS.timeMin);
  const [totalMarks, setTotalMarks] = useState(DEFAULTS.totalMarks);
  const isEmpty = objective + subjective === 0;

  useEffect(() => {
    if (!show) return;
    setObjective(DEFAULTS.objective);
    setSubjective(DEFAULTS.subjective);
    setDifficulty(DEFAULTS.difficulty);
    setTimeMin(DEFAULTS.timeMin);
    setTotalMarks(DEFAULTS.totalMarks);
  }, [show]);

  return (
    <Modal
      visible={show}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onCancel} />
        <View style={styles.box}>
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={styles.headerText}>
                <Text style={styles.title}>New quiz</Text>
                <Text style={styles.subtitle}>{subtitle}</Text>
              </View>
              <Pressable style={styles.close} onPress={onCancel} hitSlop={8}>
                <SvgLoader
                  svgFilePath="timelinePopupClose"
                  width={14}
                  height={14}
                  color="#8A8880"
                />
              </Pressable>
            </View>

            <View style={styles.row}>
              <Text style={styles.rowLabel}>Objective questions</Text>
              <Stepper
                value={String(objective)}
                onDecrement={() => setObjective((n) => Math.max(0, n - 1))}
                onIncrement={() => setObjective((n) => Math.min(20, n + 1))}
              />
            </View>
            <View style={styles.divider} />

            <View style={styles.row}>
              <Text style={styles.rowLabel}>Subjective questions</Text>
              <Stepper
                value={String(subjective)}
                onDecrement={() => setSubjective((n) => Math.max(0, n - 1))}
                onIncrement={() => setSubjective((n) => Math.min(20, n + 1))}
              />
            </View>
            <View style={styles.divider} />

            <View style={styles.row}>
              <Text style={styles.rowLabel}>Difficulty</Text>
              <View style={styles.difficultyGroup}>
                {DIFFICULTIES.map((option) => {
                  const on = option === difficulty;
                  return (
                    <Pressable
                      key={option}
                      style={[styles.difficultyChip, on && styles.difficultyChipOn]}
                      onPress={() => setDifficulty(option)}
                    >
                      <Text
                        style={[
                          styles.difficultyChipText,
                          on && styles.difficultyChipTextOn,
                        ]}
                      >
                        {option}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
            <View style={styles.divider} />

            <View style={styles.row}>
              <Text style={styles.rowLabel}>Time</Text>
              <Stepper
                value={`${timeMin} min`}
                onDecrement={() => setTimeMin((n) => Math.max(1, n - 1))}
                onIncrement={() => setTimeMin((n) => Math.min(30, n + 1))}
              />
            </View>
            <View style={styles.divider} />

            <View style={styles.row}>
              <Text style={styles.rowLabel}>Total marks</Text>
              <Stepper
                value={String(totalMarks)}
                onDecrement={() => setTotalMarks((n) => Math.max(5, n - 5))}
                onIncrement={() => setTotalMarks((n) => Math.min(100, n + 5))}
              />
            </View>
          </View>

          <View style={styles.footer}>
            <View style={styles.divider} />
            <View style={styles.footerActions}>
              <Pressable
                style={[styles.button, styles.buttonCancel]}
                onPress={onCancel}
              >
                <Text style={styles.buttonText} numberOfLines={1}>
                  Cancel
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.button,
                  styles.buttonCreate,
                  isEmpty && styles.buttonDisabled,
                ]}
                disabled={isEmpty}
                onPress={() => {
                  onCreate?.({
                    objective,
                    subjective,
                    difficulty,
                    timeMin,
                    totalMarks,
                  });
                  onCancel?.();
                }}
              >
                <Text
                  style={[styles.buttonText, styles.buttonCreateText]}
                  numberOfLines={1}
                >
                  Create quiz
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default AddQuizModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(26, 26, 26, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 640,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
  },
  content: {
    padding: 24,
    paddingBottom: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  close: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
  },
  row: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowLabel: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
  },
  divider: {
    height: 1,
    backgroundColor: '#E8E6E0',
  },
  stepper: {
    width: 170,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  stepperHit: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperBtn: {
    fontSize: 18,
    lineHeight: 22,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
  },
  stepperValue: {
    minWidth: 40,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_700Bold',
  },
  difficultyGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  difficultyChip: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  difficultyChipOn: {
    backgroundColor: '#1F1E1C',
    borderColor: '#1F1E1C',
  },
  difficultyChipText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  difficultyChipTextOn: {
    color: '#FFFFFF',
  },
  footer: {
    marginTop: 8,
  },
  footerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  button: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    flexShrink: 0,
  },
  buttonCancel: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  buttonCreate: {
    backgroundColor: '#1F1E1C',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  buttonCreateText: {
    color: '#FFFFFF',
  },
});
