import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Svg, { Line, Rect } from 'react-native-svg';
import SvgLoader from '@/utils/SvgLoader';
import {
  ANALYTICS_CHAPTERS,
  ANALYTICS_UNDERSTANDING,
  getChapterScore,
  getChapterUnderstanding,
  getLectureUnderstanding,
  type AnalyticsChapter,
} from '@/demoData/analyticsDemoData';

const BAR_GAP = 3;
const SCORE_MAX = 10;
const Y_AXIS_WIDTH = 22;
const Y_TICKS = [10, 5, 0];
const CHAPTER_BOX_HEIGHT = 68;
const UNTAUGHT_BOX_HEIGHT = 60;
const AXIS_LINE = {
  stroke: '#C8C4BC',
  strokeWidth: 1,
  strokeDasharray: '4 4',
};

const tickPosition = (tick: number) =>
  `${((SCORE_MAX - tick) / SCORE_MAX) * 100}%` as `${number}%`;

type Props = {
  selectedChapter: string;
  selectedLecture: number | null;
  onSelectChapter: (chapterName: string) => void;
  onSelectLecture: (lectureNumber: number | null) => void;
};

const UnderstandingChart = ({
  chapter,
  selectedLecture,
  onSelectLecture,
}: {
  chapter: AnalyticsChapter;
  selectedLecture: number | null;
  onSelectLecture: (lectureNumber: number | null) => void;
}) => {
  const [plot, setPlot] = useState({ width: 0, height: 0 });
  const lectureCount = chapter.lectures.length;
  const labelNumbers = chapter.lectures
    .map((lecture) => lecture.number)
    .filter(
      (number) =>
        number === 1 ||
        number === lectureCount ||
        number % 5 === 0 ||
        number === selectedLecture,
    );

  return (
    <View style={styles.chartBlock}>
      <View style={styles.chartPlotRow}>
        <View style={styles.yAxis}>
          {Y_TICKS.map((tick) => (
            <Text
              key={tick}
              style={[
                styles.smallMuted,
                styles.yTick,
                tick === 0
                  ? styles.yTickBottom
                  : { top: tickPosition(tick), marginTop: tick === SCORE_MAX ? 0 : -8 },
              ]}
            >
              {tick}
            </Text>
          ))}
        </View>

        <View
          style={styles.plot}
          onLayout={(event) =>
            setPlot({
              width: event.nativeEvent.layout.width,
              height: event.nativeEvent.layout.height,
            })
          }
        >
          <View style={styles.barsRow}>
            {chapter.lectures.map((lecture) => {
              const selected = selectedLecture === lecture.number;

              return (
                <Pressable
                  key={lecture.number}
                  style={styles.barCol}
                  onPress={() =>
                    onSelectLecture(selected ? null : lecture.number)
                  }
                >
                  <View
                    style={[
                      styles.barVertical,
                      selected && styles.barVerticalSelected,
                      {
                        height: `${(Number(lecture.score) / SCORE_MAX) * 100}%`,
                      },
                    ]}
                  />
                </Pressable>
              );
            })}
          </View>

          {plot.width > 0 ? (
            <Svg
              width={plot.width}
              height={plot.height}
              style={styles.axes}
              pointerEvents="none"
            >
              <Line
                x1={0.5}
                y1={0}
                x2={0.5}
                y2={plot.height}
                {...AXIS_LINE}
              />
              <Line
                x1={0}
                y1={plot.height - 0.5}
                x2={plot.width}
                y2={plot.height - 0.5}
                {...AXIS_LINE}
              />
            </Svg>
          ) : null}
        </View>
      </View>

      <View style={styles.labelsRow}>
        {labelNumbers.map((number) => (
          <Text
            key={number}
            style={[
              styles.smallMuted,
              styles.barLabel,
              selectedLecture === number && styles.barLabelSelected,
              {
                left: `${((number - 0.5) / lectureCount) * 100}%`,
              },
            ]}
          >
            {number}
          </Text>
        ))}
      </View>
    </View>
  );
};

const UntaughtChapter = ({
  name,
  selected,
  onPress,
}: {
  name: string;
  selected: boolean;
  onPress: () => void;
}) => {
  const [size, setSize] = useState({ width: 0, height: 0 });

  return (
    <Pressable
      style={[
        styles.chapterBox,
        styles.untaughtChapter,
        selected && styles.chapterSelected,
      ]}
      onPress={onPress}
      onLayout={(event) =>
        setSize({
          width: event.nativeEvent.layout.width,
          height: event.nativeEvent.layout.height,
        })
      }
    >
      {size.width > 0 && !selected ? (
        <Svg
          width={size.width}
          height={size.height}
          style={StyleSheet.absoluteFill}
        >
          <Rect
            x={1.5}
            y={1.5}
            width={size.width - 3}
            height={size.height - 3}
            rx={12}
            stroke="#C8C4BC"
            strokeWidth={1}
            strokeDasharray="5 4"
            fill="none"
          />
        </Svg>
      ) : null}
      <Text style={[styles.chapterName, styles.untaughtName]} numberOfLines={1}>
        {name}
      </Text>
      <Text style={styles.smallMuted}>Not taught yet</Text>
    </Pressable>
  );
};

const UnderstandingCard = ({
  selectedChapter,
  selectedLecture,
  onSelectChapter,
  onSelectLecture,
}: Props) => {
  const { label, max } = ANALYTICS_UNDERSTANDING;
  const chapter =
    ANALYTICS_CHAPTERS.find((item) => item.name === selectedChapter) ??
    ANALYTICS_CHAPTERS[0];
  const understanding =
    selectedLecture == null
      ? getChapterUnderstanding(chapter)
      : getLectureUnderstanding(chapter, selectedLecture);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.sectionLabel}>{label}</Text>
        <Pressable style={styles.deepDive}>
          <Text style={styles.deepDiveText}>Deep dive</Text>
          <SvgLoader
            svgFilePath="rightChevron"
            width={16}
            height={16}
            color="#1F1E1C"
          />
        </Pressable>
      </View>

      <View style={styles.chapters}>
        {ANALYTICS_CHAPTERS.map((item) => {
          const selected = item.name === selectedChapter;
          const score = getChapterScore(item);
          return item.lectures.length ? (
            <Pressable
              key={item.name}
              style={[
                styles.chapterBox,
                styles.chapter,
                selected && styles.chapterSelected,
              ]}
              onPress={() => onSelectChapter(item.name)}
            >
              <View style={styles.chapterTop}>
                <Text style={styles.chapterName} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.chapterScore}>{score}</Text>
              </View>
              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.barFill,
                    { width: `${Number(score) * 10}%` },
                  ]}
                />
              </View>
            </Pressable>
          ) : (
            <UntaughtChapter
              key={item.name}
              name={item.name}
              selected={selected}
              onPress={() => onSelectChapter(item.name)}
            />
          );
        })}
      </View>

      <View style={styles.summaryRow}>
        <View style={styles.scoreBlock}>
          <View style={styles.scoreRow}>
            <Text style={styles.score}>{understanding.score}</Text>
            <Text style={styles.max}>{max}</Text>
          </View>
          <Text style={styles.meta} numberOfLines={1}>
            {understanding.meta}
          </Text>
        </View>

        <View style={styles.metrics}>
          {understanding.metrics.map((metric) => (
            <View key={metric.label} style={styles.metric}>
              <Text style={styles.smallMuted}>{metric.label}</Text>
              <Text style={styles.metricValue}>{metric.value}</Text>
            </View>
          ))}
        </View>
      </View>

      <UnderstandingChart
        chapter={chapter}
        selectedLecture={selectedLecture}
        onSelectLecture={onSelectLecture}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    gap: 12,
    overflow: 'hidden',
  },
  header: {
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionLabel: {
    flex: 1,
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  deepDive: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  deepDiveText: {
    fontSize: 14,
    lineHeight: 16,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  chapters: {
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  chapterBox: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: 10,
    paddingVertical: 8,
    justifyContent: 'center',
    gap: 6,
    borderRadius: 12,
  },
  untaughtChapter: {
    height: UNTAUGHT_BOX_HEIGHT,
    gap: 0,
  },
  chapter: {
    height: CHAPTER_BOX_HEIGHT,
    borderWidth: 1,
    borderColor: '#E4E2DC',
    backgroundColor: '#FFFFFF',
  },
  chapterSelected: {
    borderWidth: 2,
    borderColor: '#1F1E1C',
    backgroundColor: '#F6F5F1',
  },
  chapterTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  chapterName: {
    flex: 1,
    minWidth: 0,
    height: 18,
    fontSize: 12,
    lineHeight: 18,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  untaughtName: {
    flex: 0,
    alignSelf: 'stretch',
  },
  chapterScore: {
    fontSize: 16,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
  },
  barTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E4E1D8',
    overflow: 'hidden',
  },
  barFill: {
    height: 4,
    borderRadius: 4,
    backgroundColor: '#9F988E',
  },
  summaryRow: {
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 24,
    marginTop: -4,
  },
  scoreBlock: {
    flexShrink: 0,
    gap: 4,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
  },
  score: {
    height: 56,
    fontSize: 48,
    lineHeight: 56,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  max: {
    height: 24,
    fontSize: 16,
    lineHeight: 24,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  meta: {
    fontSize: 12,
    lineHeight: 16,
    color: '#87590A',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  chartBlock: {
    width: '100%',
    flex: 1,
    minHeight: 0,
    marginTop: 8,
    overflow: 'hidden',
  },
  chartPlotRow: {
    flex: 1,
    minHeight: 0,
    flexDirection: 'row',
  },
  yAxis: {
    width: Y_AXIS_WIDTH,
    height: '100%',
  },
  yTick: {
    position: 'absolute',
    right: 6,
    height: 16,
  },
  yTickBottom: {
    bottom: 0,
  },
  plot: {
    flex: 1,
    minWidth: 0,
    height: '100%',
  },
  axes: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
  barsRow: {
    flex: 1,
    minHeight: 0,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: BAR_GAP,
    paddingHorizontal: 2,
  },
  barCol: {
    flex: 1,
    minWidth: 0,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  barVertical: {
    width: 11,
    minHeight: 2,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    backgroundColor: '#C8C4BC',
  },
  barVerticalSelected: {
    backgroundColor: '#1F1E1C',
  },
  labelsRow: {
    height: 16,
    marginTop: 8,
    marginLeft: Y_AXIS_WIDTH,
    overflow: 'visible',
  },
  barLabel: {
    position: 'absolute',
    width: 24,
    marginLeft: -12,
    textAlign: 'center',
  },
  barLabelSelected: {
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  smallMuted: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  metrics: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
  },
  metric: {
    flex: 1,
    gap: 4,
    paddingLeft: 16,
    borderLeftWidth: 1,
    borderLeftColor: '#E4E2DC',
  },
  metricValue: {
    fontSize: 16,
    lineHeight: 16,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
});

export default UnderstandingCard;
