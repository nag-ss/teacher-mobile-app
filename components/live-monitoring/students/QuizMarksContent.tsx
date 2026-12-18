import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LIVE_QUIZ_PANEL } from '@/demoData/liveMonitoringDemoData';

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

const QuizMarksContent = ({
  student,
}: {
  student: { name: string; score: number };
}) => {
  const earned = marksFor(student.name, student.score);

  return (
    <>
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
            <Text style={styles.legendText}>{label}</Text>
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
              <Text style={[styles.cell, styles.heavy, styles.questionId]}>
                {question.id}
              </Text>
              <Text style={[styles.cell, styles.muted, styles.questionKind]}>
                {question.kind}
              </Text>
              <Text style={[styles.cell, styles.heavy]}>
                {got}/{question.max}
              </Text>
              <View style={[styles.mark, tone.mark]}>
                <Text style={[styles.markText, styles.heavy, tone.text]}>
                  {tone.icon}
                </Text>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </>
  );
};

export default QuizMarksContent;

const styles = StyleSheet.create({
  heavy: {
    fontFamily: 'Inter_700Bold',
  },
  muted: {
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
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
  legendText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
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
  cell: {
    fontSize: 14,
    lineHeight: 18,
    color: '#1F1E1C',
    includeFontPadding: false,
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
});
