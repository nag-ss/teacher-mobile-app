import React, { useEffect, useState } from 'react';
import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import SvgLoader from '@/utils/SvgLoader';
import DifficultyChangeModal from '@/components/PrepClass/DifficultyChangeModal';
import { type QuizDifficulty } from '@/demoData/quizViewDemoData';
import { selectQuizView, updateQuizSettings } from '@/store/quizViewSlice';

interface QuizSettingsModalProps {
  show: boolean;
  onCancel?: () => void;
}

const DIFFICULTIES: QuizDifficulty[] = ['Easy', 'Moderate', 'Hard'];

const Stepper = ({ value }: { value: string }) => (
  <View style={styles.stepper}>
    <Text style={styles.stepperBtn}>−</Text>
    <Text style={styles.stepperValue}>{value}</Text>
    <Text style={styles.stepperBtn}>+</Text>
  </View>
);

const Label = ({
  title,
  hint,
}: {
  title: string;
  hint?: string;
}) => (
  <View style={styles.rowLeft}>
    <Text style={styles.rowLabel}>{title}</Text>
    {hint ? <Text style={styles.rowHint}>{hint}</Text> : null}
  </View>
);

const QuizSettingsModal = ({ show, onCancel }: QuizSettingsModalProps) => {
  const dispatch = useDispatch();
  const { settings: saved } = useSelector(selectQuizView);
  const [difficulty, setDifficulty] = useState(saved.difficulty);
  const [wholeClassAsTest, setWholeClassAsTest] = useState(
    saved.wholeClassAsTest,
  );
  const [pendingDifficulty, setPendingDifficulty] =
    useState<QuizDifficulty>('Hard');
  const [showDifficultyModal, setShowDifficultyModal] = useState(false);

  useEffect(() => {
    if (!show) return;
    setDifficulty(saved.difficulty);
    setWholeClassAsTest(saved.wholeClassAsTest);
  }, [show, saved]);

  const closeWithoutSave = () => {
    setShowDifficultyModal(false);
    onCancel?.();
  };

  const saveAndClose = () => {
    // API: save the settings for this quiz.
    dispatch(updateQuizSettings({ difficulty, wholeClassAsTest }));
    setShowDifficultyModal(false);
    onCancel?.();
  };

  const footerHint = wholeClassAsTest
    ? 'No teaching · the lesson page is kept for later · shown as a class test'
    : 'Teaching 40 min · Quiz 10 min · 25 marks';

  return (
    <>
      <Modal
        visible={show}
        transparent
        animationType="fade"
        onRequestClose={closeWithoutSave}
      >
        <View style={styles.overlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={closeWithoutSave} />
          <View style={styles.box}>
            <View style={styles.content}>
              <View style={styles.header}>
                <View style={styles.headerText}>
                  <Text style={styles.title}>Quiz settings</Text>
                  <Text style={styles.subtitle}>Splitting · signs</Text>
                </View>
                <Pressable
                  style={styles.close}
                  onPress={closeWithoutSave}
                  hitSlop={8}
                >
                  <SvgLoader
                    svgFilePath="timelinePopupClose"
                    width={14}
                    height={14}
                    color="#8A8880"
                  />
                </Pressable>
              </View>

              <View style={styles.row}>
                <Label
                  title="Objective questions"
                  hint="+ SuperSlate writes one · — asks first"
                />
                <Stepper value="6" />
              </View>
              <View style={styles.divider} />

              <View style={styles.row}>
                <Label title="Subjective questions" />
                <Stepper value="2" />
              </View>
              <View style={styles.divider} />

              <View style={styles.row}>
                <Label
                  title="Difficulty"
                  hint="Rewrites only questions you haven't edited"
                />
                <View style={styles.difficultyGroup}>
                  {DIFFICULTIES.map((option) => {
                    const on = option === difficulty;
                    return (
                      <Pressable
                        key={option}
                        style={[
                          styles.difficultyChip,
                          on && styles.difficultyChipOn,
                        ]}
                        onPress={() => {
                          if (option === difficulty) return;
                          setPendingDifficulty(option);
                          setShowDifficultyModal(true);
                        }}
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
                <Label title="Time" />
                <Stepper value="10 min" />
              </View>
              <View style={styles.divider} />

              <View style={styles.row}>
                <Label
                  title="Total marks"
                  hint="In steps of 5 · SuperSlate shares them across the questions"
                />
                <Stepper value="20" />
              </View>
              <View style={styles.divider} />

              <View style={styles.row}>
                <Label
                  title="Whole class as a test"
                  hint="No teaching; the quiz takes the 50 minutes"
                />
                <Pressable
                  style={[styles.toggle, wholeClassAsTest && styles.toggleOn]}
                  onPress={() => setWholeClassAsTest((v) => !v)}
                >
                  <View style={styles.toggleKnob} />
                </Pressable>
              </View>
              <View style={styles.divider} />

              <View style={styles.hintRow}>
                <Text style={styles.footerHint}>{footerHint}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.footer}>
              <Pressable style={styles.doneBtn} onPress={saveAndClose}>
                <Text style={styles.doneBtnText}>Done</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      <DifficultyChangeModal
        show={showDifficultyModal}
        difficulty={pendingDifficulty}
        onCancel={() => setShowDifficultyModal(false)}
        onConfirm={() => {
          setDifficulty(pendingDifficulty);
          setShowDifficultyModal(false);
        }}
      />
    </>
  );
};

export default QuizSettingsModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(26, 26, 26, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 640,
    height: 616,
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
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  rowLeft: {
    flex: 1,
    gap: 2,
  },
  rowLabel: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
  },
  rowHint: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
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
  toggle: {
    width: 40,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#D9D7D0',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleOn: {
    backgroundColor: '#1F1E1C',
    alignItems: 'flex-end',
  },
  toggleKnob: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  hintRow: {
    height: 64,
    justifyContent: 'center',
  },
  footerHint: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
  },
  footer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingHorizontal: 24,
  },
  doneBtn: {
    width: 70,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#1F1E1C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneBtnText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
  },
});
