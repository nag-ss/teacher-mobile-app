import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { QuizResultBars } from '@/components/live-monitoring/layout/LiveResultGraphs';
import StudentActivityPanel from '@/components/live-monitoring/students/StudentActivityPanel';
import { LIVE_QUIZ_DETAIL, LIVE_QUIZ_RESULTS, liveQuizDetailFill } from '@/demoData/liveMonitoringDemoData';
import { DetailHeader, ResultGroup, SeeAllButton, styles } from '@/components/live-monitoring/detail/shared';

const scoreValue = (score: string) => Number(score.split('/')[0]) || 0;

const QuizResults = ({
  onSelect,
}: {
  onSelect: (person: { name: string; score: string }) => void;
}) => (
  <View style={styles.stack}>
    <View style={[styles.countRow, styles.resultsCount]}>
      <Text style={styles.count}>{LIVE_QUIZ_RESULTS.average}</Text>
      <Text style={styles.hint}>{LIVE_QUIZ_RESULTS.summary}</Text>
    </View>
    <View style={[styles.line, styles.sectionRow]}>
      <Text style={[styles.statusText, styles.grow, styles.sectionTitle]}>{LIVE_QUIZ_RESULTS.section}</Text>
      <Text style={styles.headerMeta}>{LIVE_QUIZ_RESULTS.tapQuestion}</Text>
    </View>
    <QuizResultBars questions={LIVE_QUIZ_RESULTS.questions} />
    <View style={styles.tapHint}>
      <Text style={[styles.headerMeta, styles.tapHintText]}>{LIVE_QUIZ_RESULTS.tapHint}</Text>
    </View>
    <View style={styles.groups}>
      <ResultGroup label={LIVE_QUIZ_RESULTS.topLabel} tone="top" people={LIVE_QUIZ_RESULTS.top} onPress={onSelect} />
      <ResultGroup
        label={LIVE_QUIZ_RESULTS.helpLabel}
        tone="help"
        people={LIVE_QUIZ_RESULTS.help}
        onPress={onSelect}
      />
    </View>
  </View>
);

const QuizDetail = ({
  ended,
  showResults,
  onSeeResults,
  onEndQuiz,
  onSeeAll,
}: {
  ended: boolean;
  showResults: boolean;
  onSeeResults: () => void;
  onEndQuiz: () => void;
  onSeeAll: () => void;
}) => {
  const [selected, setSelected] = useState<{ name: string; score: number } | null>(null);

  return (
  <View style={[styles.detailColumn, styles.grow]}>
    <DetailHeader
      title={showResults ? LIVE_QUIZ_RESULTS.title : LIVE_QUIZ_DETAIL.title}
      meta={ended ? LIVE_QUIZ_RESULTS.ended : LIVE_QUIZ_DETAIL.sent}
    />
    {showResults ? (
      <QuizResults
        onSelect={(person) => setSelected({ name: person.name, score: scoreValue(person.score) })}
      />
    ) : (
      <View style={styles.stack}>
        <View style={styles.countBlock}>
          <View style={styles.countRow}>
            <Text style={styles.count}>{LIVE_QUIZ_DETAIL.done}</Text>
            <Text style={styles.hint}>{LIVE_QUIZ_DETAIL.ofDone}</Text>
          </View>
          <View style={styles.track}>
            <View style={[styles.fill, { width: liveQuizDetailFill }]} />
          </View>
        </View>
        <Text style={styles.hint}>{LIVE_QUIZ_DETAIL.timeLeft}</Text>
        <Text style={[styles.statusText, styles.resultsLabel]}>{LIVE_QUIZ_DETAIL.resultsLabel}</Text>
        <View style={styles.results}>
          {LIVE_QUIZ_DETAIL.students.map((student) => (
            <Pressable
              key={student.name}
              style={[styles.line, styles.resultItem]}
              onPress={() => setSelected({ name: student.name, score: scoreValue(student.score) })}
            >
              <View style={styles.resultName}>
                <View style={[styles.dot, student.tone === 'full' && styles.resultDotFull]} />
                <Text style={[styles.hint, styles.ink]}>{student.name}</Text>
              </View>
              <Text
                style={[
                  styles.hint,
                  styles.resultScore,
                  student.tone === 'full' ? styles.scoreFull : styles.scoreLow,
                ]}
              >
                {student.score}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={[styles.hint, styles.quizNote]}>{LIVE_QUIZ_DETAIL.note}</Text>
      </View>
    )}
    <View style={styles.quizActions}>
      {ended ? (
        <SeeAllButton label={LIVE_QUIZ_DETAIL.seeAllLabel} onPress={onSeeAll} />
      ) : (
        <>
          <Pressable style={[styles.actionBtn, styles.outline]} onPress={onEndQuiz}>
            <Text style={styles.everyoneText}>{LIVE_QUIZ_DETAIL.endLabel}</Text>
          </Pressable>
          {showResults ? (
            <Pressable style={[styles.actionBtn, styles.outline, styles.seeAllHalf]} onPress={onSeeAll}>
              <Text style={styles.everyoneText}>{LIVE_QUIZ_DETAIL.seeAllLabel}</Text>
              <SvgLoader svgFilePath="rightChevron" width={16} height={16} color="#1F1E1C" />
            </Pressable>
          ) : (
            <Pressable style={[styles.actionBtn, styles.seeResults]} onPress={onSeeResults}>
              <Text style={[styles.everyoneText, styles.whiteText]}>{LIVE_QUIZ_DETAIL.resultsButton}</Text>
            </Pressable>
          )}
        </>
      )}
    </View>
    <StudentActivityPanel
      mode="quiz"
      student={selected}
      onClose={() => setSelected(null)}
    />
  </View>
  );
};

export default QuizDetail;
