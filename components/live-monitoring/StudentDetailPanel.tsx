import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { LIVE_QUIZ_PANEL } from '@/demoData/liveMonitoringDemoData';
import NotebookModal from '@/components/live-monitoring/NotebookModal';

const JAHNAVI_MARKS = [2, 0, 2, 2, 0, 2, 3, 2];

const marksFor = (name: string, score: number) => {
  if (name === 'Jahnavi D.') return JAHNAVI_MARKS;
  let left = score;
  return LIVE_QUIZ_PANEL.questions.map((question) => {
    const earned = Math.min(question.max, Math.max(left, 0));
    left -= earned;
    return earned;
  });
};

const resultOf = (earned: number, max: number) => {
  if (earned === max) return 'right' as const;
  if (earned === 0) return 'wrong' as const;
  return 'part' as const;
};

const StudentDetailPanel = ({
  student,
  onClose,
}: {
  student: { name: string; score: number } | null;
  onClose: () => void;
}) => {
  const [notebookOpen, setNotebookOpen] = useState(false);
  const earned = student ? marksFor(student.name, student.score) : [];

  return (
    <>
    <Modal
      animationType="fade"
      transparent
      visible={student != null}
      statusBarTranslucent
      presentationStyle="overFullScreen"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        {student ? (
          <View style={styles.panel}>
            <View style={styles.header}>
              <View style={styles.titleBlock}>
                <Text style={styles.title}>{student.name}</Text>
                <Text style={[styles.meta, styles.muted, styles.regular]}>
                  {LIVE_QUIZ_PANEL.quiz} · {LIVE_QUIZ_PANEL.status}
                </Text>
              </View>
              <Pressable style={styles.close} onPress={onClose} hitSlop={8}>
                <SvgLoader svgFilePath="timelinePopupClose" width={16} height={16} color="#6F6C66" />
              </Pressable>
            </View>

            <View style={styles.scoreRow}>
              <Text style={styles.score}>{student.score}</Text>
              <Text style={styles.marks}>{LIVE_QUIZ_PANEL.marksSuffix}</Text>
              <Text style={[styles.text, styles.muted, styles.regular, styles.submitted]}>
                {LIVE_QUIZ_PANEL.submitted}
              </Text>
            </View>

            <View style={styles.legend}>
              {(
                [
                  [LIVE_QUIZ_PANEL.right, styles.rightDot],
                  [LIVE_QUIZ_PANEL.wrong, styles.wrongDot],
                  [LIVE_QUIZ_PANEL.part, styles.partDot],
                ] as const
              ).map(([label, dot]) => (
                <View key={label} style={styles.legendItem}>
                  <View style={[styles.dot, dot]} />
                  <Text style={[styles.text, styles.muted, styles.regular]}>{label}</Text>
                </View>
              ))}
            </View>

            <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
              {LIVE_QUIZ_PANEL.questions.map((question, index) => {
                const got = earned[index] ?? 0;
                const result = resultOf(got, question.max);
                const tone = {
                  right: { mark: styles.markRight, text: styles.rightText, icon: '✓' },
                  wrong: { mark: styles.markWrong, text: styles.wrongText, icon: '✕' },
                  part: { mark: styles.markPart, text: styles.muted, icon: '½' },
                }[result];
                return (
                  <View key={question.id} style={styles.question}>
                    <Text style={[styles.text, styles.ink, styles.heavy, styles.questionId]}>{question.id}</Text>
                    <Text style={[styles.text, styles.muted, styles.regular, styles.questionKind]}>{question.kind}</Text>
                    <Text style={[styles.text, styles.ink, styles.heavy]}>
                      {got}/{question.max}
                    </Text>
                    <View style={[styles.mark, tone.mark]}>
                      <Text style={[styles.markText, styles.heavy, tone.text]}>{tone.icon}</Text>
                    </View>
                  </View>
                );
              })}
            </ScrollView>

            <View style={styles.divider} />
            <View style={styles.actions}>
              <Pressable style={[styles.button, styles.notebook]} onPress={() => setNotebookOpen(true)}>
                <Text style={[styles.text, styles.ink, styles.semi]}>{LIVE_QUIZ_PANEL.notebook}</Text>
              </Pressable>
              <Pressable style={[styles.button, styles.student360]}>
                <Text style={[styles.text, styles.white, styles.semi]}>{LIVE_QUIZ_PANEL.student360}</Text>
              </Pressable>
            </View>
          </View>
        ) : null}
      </View>
    </Modal>
    <NotebookModal
      visible={notebookOpen && student != null}
      name={student?.name ?? ''}
      onClose={() => setNotebookOpen(false)}
    />
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(31, 30, 28, 0.24)',
  },
  panel: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: 500,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    paddingTop: 24,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  titleBlock: {
    flex: 1,
    gap: 12,
  },
  title: {
    height: 28,
    fontSize: 20,
    lineHeight: 28,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  meta: {
    height: 16,
    fontSize: 14,
    lineHeight: 16,
    includeFontPadding: false,
  },
  close: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginTop: 20,
  },
  score: {
    fontSize: 32,
    lineHeight: 32,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  marks: {
    fontSize: 16,
    lineHeight: 24,
    color: '#6F6C66',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  submitted: {
    marginLeft: 'auto',
  },
  text: {
    fontSize: 14,
    lineHeight: 18,
    includeFontPadding: false,
  },
  ink: {
    color: '#1F1E1C',
  },
  muted: {
    color: '#6F6C66',
  },
  white: {
    color: '#FFFFFF',
  },
  regular: {
    fontFamily: 'Inter_400Regular',
  },
  semi: {
    fontFamily: 'Inter_600SemiBold',
  },
  heavy: {
    fontFamily: 'Inter_700Bold',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 24,
    marginTop: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  rightDot: {
    backgroundColor: '#1E4FA6',
  },
  wrongDot: {
    backgroundColor: '#D69A1E',
  },
  partDot: {
    backgroundColor: '#8A8880',
  },
  list: {
    flex: 1,
    marginTop: 8,
  },
  question: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 52,
    borderBottomWidth: 1,
    borderBottomColor: '#E6E4DE',
  },
  questionId: {
    width: 28,
  },
  questionKind: {
    flex: 1,
  },
  mark: {
    width: 28,
    height: 28,
    marginLeft: 4,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markRight: {
    backgroundColor: '#E8F0FC',
  },
  markWrong: {
    backgroundColor: '#FBF2DF',
  },
  markPart: {
    backgroundColor: '#F1EFEA',
  },
  markText: {
    fontSize: 12,
    lineHeight: 16,
    includeFontPadding: false,
  },
  rightText: {
    color: '#1E4FA6',
  },
  wrongText: {
    color: '#87590A',
  },
  divider: {
    height: 1,
    marginHorizontal: -24,
    backgroundColor: '#E6E4DE',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  button: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notebook: {
    width: 139,
    borderWidth: 1,
    borderColor: '#E6E4DE',
  },
  student360: {
    width: 190,
    backgroundColor: '#1F1E1C',
  },
});

export default StudentDetailPanel;
