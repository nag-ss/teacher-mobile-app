import { View, Text, StyleSheet } from 'react-native';
import Svg, { Defs, Line, Path, Pattern, Rect } from 'react-native-svg';

export type QuizBarQuestion = {
  id: string;
  label: string;
  value?: number;
  tone?: 'low' | 'pending';
};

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

export const QuizResultBars = ({ questions }: { questions: QuizBarQuestion[] }) => (
  <View style={styles.bars}>
    {questions.map((question) => {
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
                { height: ((question.value ?? 0) / 100) * BAR_HEIGHT },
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
);

const CURVE_W = 431;
const CURVE_H = 132;
const CURVE_STEPS = 60;

const buildCurvePoints = (mean: number, sigma: number, maxScore: number) =>
  Array.from({ length: CURVE_STEPS + 1 }, (_, index) => {
    const t = index / CURVE_STEPS;
    const score = t * maxScore;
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

export const ScoreCurve = ({
  averageScore,
  averageLabel,
  ranges,
  maxScore,
  curveMean,
  curveSigma,
}: {
  averageScore: number;
  averageLabel: string;
  ranges: string[];
  maxScore: number;
  curveMean: number;
  curveSigma: number;
}) => {
  const curvePoints = buildCurvePoints(curveMean, curveSigma, maxScore);
  const averageIndex = Math.round((averageScore / maxScore) * CURVE_STEPS);
  const averageX = (averageScore / maxScore) * CURVE_W;

  return (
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
          {averageLabel}
        </Text>
      </View>
      <View style={styles.ranges}>
        {ranges.map((range) => (
          <Text key={range} style={[styles.headerMeta, styles.rangeLabel]}>
            {range}
          </Text>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerMeta: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  ink: {
    color: '#1F1E1C',
  },
  scoreLow: {
    color: '#87590A',
  },
  everyoneText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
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
});
