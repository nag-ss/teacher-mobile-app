import { View, Text, StyleSheet, Pressable } from 'react-native';
import Svg, { Defs, Line, Path, Pattern, Rect } from 'react-native-svg';
import SvgLoader from '@/utils/SvgLoader';
import {
  LIVE_ATTENDANCE,
  LIVE_EMPTY_DETAIL,
  LIVE_QUIZ,
  LIVE_QUIZ_DETAIL,
  LIVE_QUIZ_RESULTS,
  LIVE_NOTEBOOK,
  LIVE_NOTEBOOK_DETAIL,
  LIVE_NOTEBOOK_RESULTS,
  liveAttendanceFill,
  liveNotebookFill,
  liveQuizDetailFill,
} from '@/demoData/liveMonitoringDemoData';

type LiveDetailBoxProps = {
  selectedTitle: string | null;
  attendanceSent: boolean;
  quizSent: boolean;
  notebookSent: boolean;
  notebookOver: boolean;
  onSeeNotebookResults: () => void;
  quizOver: boolean;
  onEndQuiz: () => void;
};

const LiveDetailBox = ({
  selectedTitle,
  attendanceSent,
  quizSent,
  notebookSent,
  notebookOver,
  onSeeNotebookResults,
  quizOver,
  onEndQuiz,
}: LiveDetailBoxProps) => {
  const showQuiz = quizSent && selectedTitle === LIVE_QUIZ.title;
  const showAttendance = attendanceSent && selectedTitle === LIVE_ATTENDANCE.title;
  const showNotebook = notebookSent && selectedTitle === LIVE_NOTEBOOK.title;

  return (
    <View style={styles.box}>
      {showQuiz ? (
        <QuizDetail ended={quizOver} onEndQuiz={onEndQuiz} />
      ) : showAttendance ? (
        <AttendanceDetail />
      ) : showNotebook ? (
        <NotebookDetail results={notebookOver} onSeeResults={onSeeNotebookResults} />
      ) : (
        <EmptyDetail />
      )}
    </View>
  );
};

const DetailHeader = ({ title, meta }: { title: string; meta: string }) => (
  <View style={styles.header}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.headerMeta}>{meta}</Text>
  </View>
);

const SeeAllButton = ({ label }: { label: string }) => (
  <Pressable style={[styles.seeAll, styles.outline]}>
    <Text style={styles.everyoneText}>{label}</Text>
    <SvgLoader svgFilePath="rightChevron" width={16} height={16} color="#1F1E1C" />
  </Pressable>
);

const EmptyDetail = () => (
  <>
    <DetailHeader title={LIVE_EMPTY_DETAIL.title} meta={LIVE_EMPTY_DETAIL.started} />
    <View style={styles.emptyCard}>
      <Text style={styles.emptyTitle}>{LIVE_EMPTY_DETAIL.emptyTitle}</Text>
      <Text style={styles.hint}>{LIVE_EMPTY_DETAIL.emptyBody}</Text>
    </View>
  </>
);

const AttendanceDetail = () => (
  <View style={styles.detailColumn}>
    <DetailHeader title={LIVE_ATTENDANCE.title} meta={LIVE_ATTENDANCE.openUntil} />
    <View style={styles.stack}>
      <View style={styles.countBlock}>
        <View style={styles.countRow}>
          <Text style={styles.count}>{LIVE_ATTENDANCE.present}</Text>
          <Text style={styles.hint}>{LIVE_ATTENDANCE.ofPresent}</Text>
        </View>
        <View style={styles.track}>
          <View style={[styles.fill, { width: liveAttendanceFill }]} />
        </View>
      </View>
      <Text style={styles.hint}>{LIVE_ATTENDANCE.hint}</Text>
      <View style={[styles.line, styles.filterRow]}>
        <View style={[styles.grow, styles.status]}>
          <View style={styles.dot} />
          <Text style={styles.statusText} numberOfLines={1}>
            {LIVE_ATTENDANCE.status}
          </Text>
        </View>
        <View style={styles.everyone}>
          <Text style={styles.everyoneText}>{LIVE_ATTENDANCE.everyone}</Text>
          <SvgLoader
            style={styles.everyoneArrow}
            svgFilePath="rightChevron"
            width={16}
            height={16}
            color="#1F1E1C"
          />
        </View>
      </View>
      <View style={styles.chips}>
        {LIVE_ATTENDANCE.students.map((name) => (
          <View key={name} style={styles.chip}>
            <View style={styles.dot} />
            <Text style={[styles.hint, styles.scoreLow]}>{name}</Text>
          </View>
        ))}
      </View>
    </View>
  </View>
);

const BAR_HEIGHT = 88;

const StripeBar = ({ id }: { id: string }) => (
  <Svg width="100%" height="100%">
    <Defs>
      <Pattern
        id={id}
        patternUnits="userSpaceOnUse"
        width={16}
        height={16}
        patternTransform="rotate(45)"
      >
        <Rect width={16} height={16} fill="#F8F7F3" />
        <Line x1={0} y1={0} x2={0} y2={16} stroke="#F1EFEA" strokeWidth={12} />
      </Pattern>
    </Defs>
    <Rect width="100%" height="100%" fill={`url(#${id})`} />
  </Svg>
);

const QuizResults = () => (
  <View style={styles.stack}>
    <View style={[styles.countRow, styles.resultsCount]}>
      <Text style={styles.count}>{LIVE_QUIZ_RESULTS.average}</Text>
      <Text style={styles.hint}>{LIVE_QUIZ_RESULTS.summary}</Text>
    </View>
    <View style={[styles.line, styles.sectionRow]}>
      <Text style={[styles.statusText, styles.grow, styles.sectionTitle]}>{LIVE_QUIZ_RESULTS.section}</Text>
      <Text style={styles.headerMeta}>{LIVE_QUIZ_RESULTS.tapQuestion}</Text>
    </View>
    <View style={styles.bars}>
      {LIVE_QUIZ_RESULTS.questions.map((question) => {
        const pending = question.tone === 'pending';
        return (
          <View key={question.id} style={styles.barCol}>
            <Text
              style={[
                styles.headerMeta,
                !pending && styles.ink,
                !pending && styles.barValue,
                question.tone === 'low' && styles.scoreLow,
              ]}
            >
              {question.label}
            </Text>
            <View style={styles.barSlot}>
              <View
                style={[
                  styles.bar,
                  { height: ((question.value ?? 100) / 100) * BAR_HEIGHT },
                  question.tone === 'low' && styles.barLow,
                ]}
              >
                {pending ? <StripeBar id={`stripe-${question.id}`} /> : null}
              </View>
            </View>
            <Text style={styles.headerMeta}>{question.id}</Text>
          </View>
        );
      })}
    </View>
    <View style={styles.tapHint}>
      <Text style={[styles.headerMeta, styles.tapHintText]}>{LIVE_QUIZ_RESULTS.tapHint}</Text>
    </View>
    <View style={styles.groups}>
      <ResultGroup
        label={LIVE_QUIZ_RESULTS.topLabel}
        tone="top"
        people={LIVE_QUIZ_RESULTS.top}
      />
      <ResultGroup
        label={LIVE_QUIZ_RESULTS.helpLabel}
        tone="help"
        people={LIVE_QUIZ_RESULTS.help}
      />
    </View>
  </View>
);

const ResultGroup = ({
  label,
  tone,
  people,
}: {
  label: string;
  tone: 'top' | 'help';
  people: { name: string; score: string }[];
}) => {
  const dotStyle = [styles.dot, tone === 'top' && styles.resultDotFull];
  const scoreColor = tone === 'top' ? styles.scoreFull : styles.scoreLow;
  return (
    <View style={styles.grow}>
      <View style={styles.resultName}>
        <View style={dotStyle} />
        <Text style={[styles.statusText, scoreColor]}>{label}</Text>
      </View>
      <View style={styles.groupNames}>
        {people.map((person) => (
          <View key={person.name} style={styles.line}>
            <View style={styles.resultName}>
              <View style={dotStyle} />
              <Text style={[styles.hint, styles.ink]}>{person.name}</Text>
            </View>
            <Text style={[styles.hint, styles.resultScore, scoreColor]}>{person.score}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const CURVE_W = 431;
const CURVE_H = 132;
const CURVE_STEPS = 60;

const curvePoints = Array.from({ length: CURVE_STEPS + 1 }, (_, index) => {
  const t = index / CURVE_STEPS;
  const score = t * 10;
  const mean = 7.15;
  const sigma = 2.6;
  const height = Math.exp(-((score - mean) ** 2) / (2 * sigma * sigma));
  return {
    x: t * CURVE_W,
    y: CURVE_H - 2 - height * (CURVE_H - 36),
  };
});

const curveLine = (points: { x: number; y: number }[]) =>
  points
    .map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
    .join(' ');

const curveFill = (points: { x: number; y: number }[]) => {
  const first = points[0];
  const last = points[points.length - 1];
  return `${curveLine(points)} L${last.x.toFixed(1)} ${CURVE_H} L${first.x.toFixed(1)} ${CURVE_H} Z`;
};

const averageIndex = Math.round((LIVE_NOTEBOOK_RESULTS.averageScore / 10) * CURVE_STEPS);
const averageX = (LIVE_NOTEBOOK_RESULTS.averageScore / 10) * CURVE_W;

const ScoreCurve = () => (
  <View>
    <View style={styles.curveWrap}>
      <Svg width={CURVE_W} height={CURVE_H}>
        <Path d={curveFill(curvePoints.slice(0, averageIndex + 1))} fill="#F8F1DC" />
        <Path d={curveFill(curvePoints.slice(averageIndex))} fill="#E7E4DE" />
        <Path
          d={curveLine(curvePoints)}
          stroke="#1F1E1C"
          strokeWidth={2.5}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Line
          x1={averageX}
          y1={4}
          x2={averageX}
          y2={CURVE_H}
          stroke="#1F1E1C"
          strokeWidth={1}
          strokeDasharray="3 3"
        />
      </Svg>
      <Text style={[styles.everyoneText, styles.averageLabel, { left: averageX + 8 }]}>
        {LIVE_NOTEBOOK_RESULTS.averageLabel}
      </Text>
    </View>
    <View style={styles.ranges}>
      {LIVE_NOTEBOOK_RESULTS.ranges.map((range) => (
        <Text key={range} style={[styles.headerMeta, styles.rangeLabel]}>
          {range}
        </Text>
      ))}
    </View>
  </View>
);

const NotebookResults = () => (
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
    <ScoreCurve />
    <View style={styles.tapHint}>
      <Text style={[styles.headerMeta, styles.tapHintText]}>{LIVE_NOTEBOOK_RESULTS.tapHint}</Text>
    </View>
    <View style={styles.groups}>
      <ResultGroup label={LIVE_NOTEBOOK_RESULTS.topLabel} tone="top" people={LIVE_NOTEBOOK_RESULTS.top} />
      <ResultGroup
        label={LIVE_NOTEBOOK_RESULTS.helpLabel}
        tone="help"
        people={LIVE_NOTEBOOK_RESULTS.help}
      />
    </View>
  </View>
);

const NotebookDetail = ({
  results,
  onSeeResults,
}: {
  results: boolean;
  onSeeResults: () => void;
}) => (
  <View style={[styles.detailColumn, styles.grow]}>
    <DetailHeader
      title={results ? LIVE_NOTEBOOK_RESULTS.title : LIVE_NOTEBOOK_DETAIL.title}
      meta={results ? LIVE_NOTEBOOK_RESULTS.done : LIVE_NOTEBOOK_DETAIL.sent}
    />
    {results ? (
      <>
        <NotebookResults />
        <View style={styles.quizActions}>
          <SeeAllButton label={LIVE_NOTEBOOK_RESULTS.seeAllLabel} />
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
  </View>
);

const QuizDetail = ({
  ended,
  onEndQuiz,
}: {
  ended: boolean;
  onEndQuiz: () => void;
}) => (
  <View style={[styles.detailColumn, styles.grow]}>
    <DetailHeader
      title={ended ? LIVE_QUIZ_RESULTS.title : LIVE_QUIZ_DETAIL.title}
      meta={ended ? LIVE_QUIZ_RESULTS.ended : LIVE_QUIZ_DETAIL.sent}
    />
    {ended ? (
      <QuizResults />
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
      <Text style={[styles.statusText, styles.resultsLabel]}>
        {LIVE_QUIZ_DETAIL.resultsLabel}
      </Text>
      <View style={styles.results}>
        {LIVE_QUIZ_DETAIL.students.map((student) => (
          <View key={student.name} style={[styles.line, styles.resultItem]}>
            <View style={styles.resultName}>
              <View
                style={[styles.dot, student.tone === 'full' && styles.resultDotFull]}
              />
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
          </View>
        ))}
      </View>
      <Text style={[styles.hint, styles.quizNote]}>{LIVE_QUIZ_DETAIL.note}</Text>
    </View>
    )}
    <View style={styles.quizActions}>
      {ended ? (
        <SeeAllButton label={LIVE_QUIZ_DETAIL.seeAllLabel} />
      ) : (
        <>
          <Pressable style={[styles.actionBtn, styles.outline]} onPress={onEndQuiz}>
            <Text style={styles.everyoneText}>{LIVE_QUIZ_DETAIL.endLabel}</Text>
          </Pressable>
          <Pressable style={[styles.actionBtn, styles.seeResults]}>
            <Text style={[styles.everyoneText, styles.whiteText]}>{LIVE_QUIZ_DETAIL.resultsButton}</Text>
          </Pressable>
        </>
      )}
    </View>
  </View>
);

const styles = StyleSheet.create({
  box: {
    flex: 472,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    paddingTop: 28,
  },
  header: {
    height: 32,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_600SemiBold',
    includeFontPadding: false,
  },
  headerMeta: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  emptyCard: {
    width: 431,
    height: 128,
    backgroundColor: '#F6F5F1',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  stack: {
    gap: 12,
  },
  countBlock: {
    marginTop: 8,
    gap: 8,
  },
  resultsCount: {
    marginTop: 8,
    marginBottom: 8,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  scoreRow: {
    marginTop: 6,
  },
  count: {
    fontSize: 32,
    lineHeight: 32,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  track: {
    width: 431,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E6E4DE',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: '#1F1E1C',
  },
  hint: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  ink: {
    color: '#1F1E1C',
  },
  quizNote: {
    marginTop: 10,
  },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  filterRow: {
    marginTop: 12,
    gap: 12,
  },
  status: {
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D69A1E',
  },
  statusText: {
    flexShrink: 1,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.6,
    color: '#8A8880',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  everyone: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  everyoneText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  everyoneArrow: {
    marginTop: 2,
  },
  chips: {
    marginTop: 4,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    height: 44,
    paddingHorizontal: 12,
    borderRadius: 22,
    backgroundColor: '#FBF2DF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailColumn: {
    width: 431,
    alignSelf: 'center',
  },
  grow: {
    flex: 1,
  },
  resultsLabel: {
    marginTop: 8,
  },
  results: {
    marginTop: 4,
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 24,
  },
  resultItem: {
    width: '50%',
    paddingRight: 16,
  },
  resultName: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flexShrink: 1,
  },
  resultDotFull: {
    backgroundColor: '#1E4FA6',
  },
  resultScore: {
    fontFamily: 'Inter_700Bold',
  },
  scoreFull: {
    color: '#1E4FA6',
  },
  scoreLow: {
    color: '#87590A',
  },
  quizActions: {
    marginTop: 'auto',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  actionBtn: {
    width: 212,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outline: {
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  seeResults: {
    backgroundColor: '#1F1E1C',
  },
  whiteText: {
    color: '#FFFFFF',
  },
  seeAll: {
    width: 431,
    height: 48,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  sectionRow: {
    gap: 12,
    marginBottom: 8,
  },
  sectionTitle: {
    letterSpacing: 0,
  },
  bars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  barCol: {
    flex: 1,
    alignItems: 'center',
    gap: 12,
  },
  barValue: {
    fontFamily: 'Inter_600SemiBold',
  },
  barSlot: {
    height: BAR_HEIGHT,
    width: '100%',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '100%',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#CFCBC2',
  },
  barLow: {
    backgroundColor: '#D69A1E',
  },
  tapHint: {
    height: 38,
    marginTop: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#D9D7D0',
    borderRadius: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tapHintText: {
    textAlign: 'center',
  },
  curveWrap: {
    height: CURVE_H,
  },
  averageLabel: {
    position: 'absolute',
    top: 0,
  },
  ranges: {
    flexDirection: 'row',
    marginTop: 12,
  },
  rangeLabel: {
    flex: 1,
    textAlign: 'center',
  },
  groups: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  groupNames: {
    marginTop: 12,
    gap: 16,
  },
});

export default LiveDetailBox;
