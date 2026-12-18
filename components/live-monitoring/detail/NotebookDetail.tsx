import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { ScoreCurve } from '@/components/live-monitoring/layout/LiveResultGraphs';
import StudentActivityPanel from '@/components/live-monitoring/students/StudentActivityPanel';
import {
  LIVE_NOTEBOOK_DETAIL,
  LIVE_NOTEBOOK_RESULTS,
  liveNotebookFill,
} from '@/demoData/liveMonitoringDemoData';
import { DetailHeader, ResultGroup, SeeAllButton, styles } from '@/components/live-monitoring/detail/shared';

const scoreValue = (score: string) => Number(score.split('/')[0]) || 0;

const NotebookResults = ({
  onSelect,
}: {
  onSelect: (person: { name: string; score: string }) => void;
}) => (
  <View style={styles.stack}>
    <View style={[styles.countRow, styles.resultsCount]}>
      <Text style={styles.count}>{LIVE_NOTEBOOK_RESULTS.score}</Text>
      <Text style={styles.everyoneText}>{LIVE_NOTEBOOK_RESULTS.scoreSuffix}</Text>
      <Text style={styles.hint}>{LIVE_NOTEBOOK_RESULTS.summary}</Text>
    </View>
    <View style={[styles.line, styles.sectionRow]}>
      <Text style={[styles.statusText, styles.grow, styles.sectionTitle]}>
        {LIVE_NOTEBOOK_RESULTS.section}
      </Text>
      <Text style={styles.headerMeta}>{LIVE_NOTEBOOK_RESULTS.tapRange}</Text>
    </View>
    <ScoreCurve
      averageScore={LIVE_NOTEBOOK_RESULTS.averageScore}
      averageLabel={LIVE_NOTEBOOK_RESULTS.averageLabel}
      ranges={LIVE_NOTEBOOK_RESULTS.ranges}
      maxScore={LIVE_NOTEBOOK_RESULTS.maxScore}
      curveMean={LIVE_NOTEBOOK_RESULTS.curveMean}
      curveSigma={LIVE_NOTEBOOK_RESULTS.curveSigma}
    />
    <View style={styles.tapHint}>
      <Text style={[styles.headerMeta, styles.tapHintText]}>{LIVE_NOTEBOOK_RESULTS.tapHint}</Text>
    </View>
    <View style={styles.groups}>
      <ResultGroup
        label={LIVE_NOTEBOOK_RESULTS.topLabel}
        tone="top"
        people={LIVE_NOTEBOOK_RESULTS.top}
        onPress={onSelect}
      />
      <ResultGroup
        label={LIVE_NOTEBOOK_RESULTS.helpLabel}
        tone="help"
        people={LIVE_NOTEBOOK_RESULTS.help}
        onPress={onSelect}
      />
    </View>
  </View>
);

const NotebookDetail = ({
  results,
  onSeeResults,
  onSeeAll,
}: {
  results: boolean;
  onSeeResults: () => void;
  onSeeAll: () => void;
}) => {
  const [selected, setSelected] = useState<{ name: string; score: number } | null>(null);

  return (
  <View style={[styles.detailColumn, styles.grow]}>
    <DetailHeader
      title={results ? LIVE_NOTEBOOK_RESULTS.title : LIVE_NOTEBOOK_DETAIL.title}
      meta={results ? LIVE_NOTEBOOK_RESULTS.done : LIVE_NOTEBOOK_DETAIL.sent}
    />
    {results ? (
      <>
        <NotebookResults
          onSelect={(person) => setSelected({ name: person.name, score: scoreValue(person.score) })}
        />
        <View style={styles.quizActions}>
          <SeeAllButton label={LIVE_NOTEBOOK_RESULTS.seeAllLabel} onPress={onSeeAll} />
        </View>
      </>
    ) : (
      <>
        <View style={styles.stack}>
          <View style={styles.countBlock}>
            <View style={styles.countRow}>
              <Text style={styles.count}>{LIVE_NOTEBOOK_DETAIL.done}</Text>
              <Text style={styles.hint}>{LIVE_NOTEBOOK_DETAIL.ofSubmitted}</Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: liveNotebookFill }]} />
            </View>
          </View>
          <Text style={styles.hint}>{LIVE_NOTEBOOK_DETAIL.closes}</Text>
          <Text style={[styles.statusText, styles.resultsLabel]}>{LIVE_NOTEBOOK_DETAIL.checkedLabel}</Text>
          <View style={[styles.countRow, styles.scoreRow]}>
            <Text style={styles.count}>{LIVE_NOTEBOOK_DETAIL.score}</Text>
            <Text style={styles.everyoneText}>{LIVE_NOTEBOOK_DETAIL.scoreSuffix}</Text>
            <Text style={styles.hint}>{LIVE_NOTEBOOK_DETAIL.average}</Text>
          </View>
        </View>
        <View style={styles.quizActions}>
          <Pressable style={[styles.seeAll, styles.outline]} onPress={onSeeResults}>
            <Text style={styles.everyoneText}>{LIVE_NOTEBOOK_DETAIL.resultsButton}</Text>
          </Pressable>
        </View>
      </>
    )}
    <StudentActivityPanel
      mode="notebook"
      student={selected}
      onClose={() => setSelected(null)}
    />
  </View>
  );
};

export default NotebookDetail;
