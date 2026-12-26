import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import SvgLoader from '@/utils/SvgLoader';
import {
  ANALYTICS_CHAPTERS,
  ANALYTICS_UNDERSTANDING,
} from '@/demoData/analyticsDemoData';

const CHART_HEIGHT = 92;
const CHART_PAD_Y = 12;
const CHAPTER_BOX_HEIGHT = 80;
const DOTTED_BOX_HEIGHT = 64;

const getChartLinePath = (values: number[], width: number) => {
  const min = Math.min(...values) - 0.25;
  const max = Math.max(...values) + 0.25;
  const step = width / (values.length - 1);

  return values
    .map((value, index) => {
      const x = index * step;
      const y =
        CHART_PAD_Y +
        (1 - (value - min) / (max - min)) * (CHART_HEIGHT - CHART_PAD_Y * 2);
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');
};

const DeepDive = () => (
  <Pressable style={styles.deepDive}>
    <Text style={styles.deepDiveText}>Deep dive</Text>
    <SvgLoader
      svgFilePath="rightChevron"
      width={16}
      height={16}
      color="#1F1E1C"
    />
  </Pressable>
);

const UnderstandingChart = ({
  values,
  lectures,
}: {
  values: number[];
  lectures: string[];
}) => {
  const [width, setWidth] = useState(0);
  const linePath = width > 0 ? getChartLinePath(values, width) : null;

  return (
    <View
      style={styles.chartBlock}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    >
      {linePath ? (
        <Svg width={width} height={CHART_HEIGHT}>
          <Path
            d={`${linePath} L ${width} ${CHART_HEIGHT} L 0 ${CHART_HEIGHT} Z`}
            fill="#F4F4F4"
          />
          <Path
            d={linePath}
            stroke="#1F1E1C"
            strokeWidth={1.5}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      ) : null}

      <View style={styles.lectureRow}>
        {lectures.map((lecture) => (
          <Text key={lecture} style={styles.smallMuted}>
            {lecture}
          </Text>
        ))}
      </View>
    </View>
  );
};

const UntaughtChapter = ({ name }: { name: string }) => {
  const [width, setWidth] = useState(0);

  return (
    <View
      style={[styles.chapterBox, styles.chapterUntaught]}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    >
      {width > 0 ? (
        <Svg
          width={width}
          height={DOTTED_BOX_HEIGHT}
          style={StyleSheet.absoluteFill}
        >
          <Rect
            x={1.5}
            y={1.5}
            width={width - 3}
            height={DOTTED_BOX_HEIGHT - 3}
            rx={12}
            stroke="#E4E2DC"
            strokeWidth={1}
            strokeDasharray="5 4"
            fill="none"
          />
        </Svg>
      ) : null}
      <Text style={styles.smallMuted} numberOfLines={1}>
        {name}
      </Text>
      <Text style={styles.smallMuted}>Not taught yet</Text>
    </View>
  );
};

const UnderstandingCard = () => {
  const { label, score, max, delta, meta, lectures, trend, metrics } =
    ANALYTICS_UNDERSTANDING;
  const { label: chaptersLabel, chapters } = ANALYTICS_CHAPTERS;

  return (
    <View style={styles.card}>
      <View>
        <View style={styles.header}>
          <Text style={styles.title}>{label}</Text>
          <DeepDive />
        </View>

        <View style={styles.body}>
          <View style={styles.scoreBlock}>
            <View style={styles.scoreRow}>
              <Text style={styles.score}>{score}</Text>
              <Text style={styles.max}>{max}</Text>
            </View>
            <Text style={styles.delta}>↓ {delta}</Text>
            <Text style={styles.meta} numberOfLines={1}>
              {meta}
            </Text>
          </View>

          <UnderstandingChart values={trend} lectures={lectures} />
        </View>
      </View>

      <View style={styles.metrics}>
        {metrics.map((metric) => (
          <View key={metric.label} style={styles.metric}>
            <Text style={styles.smallMuted}>{metric.label}</Text>
            <Text style={styles.metricValue}>{metric.value}</Text>
          </View>
        ))}
      </View>

      <View style={styles.chaptersBlock}>
        <View style={styles.header}>
          <Text style={styles.title}>{chaptersLabel}</Text>
          <DeepDive />
        </View>

        <View style={styles.chapters}>
          {chapters.map((chapter) =>
            chapter.score ? (
              <View key={chapter.name} style={[styles.chapterBox, styles.chapter]}>
                <Text style={styles.chapterName} numberOfLines={1}>
                  {chapter.name}
                </Text>
                <Text style={styles.chapterScore}>{chapter.score}</Text>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      { width: `${Number(chapter.score) * 10}%` },
                    ]}
                  />
                </View>
              </View>
            ) : (
              <UntaughtChapter key={chapter.name} name={chapter.name} />
            ),
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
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
  body: {
    flexDirection: 'row',
    gap: 24,
  },
  scoreBlock: {
    paddingTop: 8,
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
  delta: {
    fontSize: 14,
    lineHeight: 20,
    color: '#87590A',
    fontFamily: 'Inter_600SemiBold',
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
    flex: 1,
    minWidth: 0,
    gap: 8,
  },
  lectureRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  smallMuted: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  metrics: {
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
  chaptersBlock: {
    paddingTop: 16,
    gap: 16,
    borderTopWidth: 1,
    borderTopColor: '#E4E2DC',
  },
  chapters: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  chapterBox: {
    flex: 1,
    minWidth: 0,
    padding: 12,
    gap: 4,
  },
  chapter: {
    height: CHAPTER_BOX_HEIGHT,
    backgroundColor: '#F6F5F1',
    borderRadius: 12,
  },
  chapterUntaught: {
    height: DOTTED_BOX_HEIGHT,
    justifyContent: 'center',
    borderRadius: 12,
  },
  chapterName: {
    height: 18,
    fontSize: 12,
    lineHeight: 16,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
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
});

export default UnderstandingCard;
