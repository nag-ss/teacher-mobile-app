import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import SvgLoader from '@/utils/SvgLoader';
import UnderstandingChart from './UnderstandingChart';
import {
  ANALYTICS_CHAPTERS,
  ANALYTICS_UNDERSTANDING,
  getChapterScore,
  getChapterUnderstanding,
  getLectureUnderstanding,
} from '@/demoData/analyticsDemoData';

const CHAPTER_BOX_HEIGHT = 68;
const UNTAUGHT_BOX_HEIGHT = 60;
const SCORE_BLOCK_WIDTH = 208;
const CHAPTER_GAP = 8;
const VISIBLE_CHAPTERS = 3.5;

type Props = {
  selectedChapter: string;
  selectedLecture: number | null;
  onSelectChapter: (chapterName: string) => void;
  onSelectLecture: (lectureNumber: number | null) => void;
};

const UntaughtChapter = ({
  name,
  width,
}: {
  name: string;
  width?: number;
}) => {
  const [size, setSize] = useState({ width: 0, height: 0 });

  return (
    <View
      style={[
        styles.chapterBox,
        styles.untaughtChapter,
        width != null && { width },
      ]}
      onLayout={(event) =>
        setSize({
          width: event.nativeEvent.layout.width,
          height: event.nativeEvent.layout.height,
        })
      }
    >
      {size.width > 0 ? (
        <View style={styles.untaughtOutline} pointerEvents="none">
          <Svg width="100%" height="100%">
            <Rect
              x={1}
              y={1}
              width="98%"
              height="98%"
              rx={12}
              stroke="#C8C4BC"
              strokeWidth={1}
              strokeDasharray="5 4"
              fill="none"
            />
          </Svg>
        </View>
      ) : null}
      <Text style={[styles.chapterName, styles.untaughtName]} numberOfLines={1}>
        {name}
      </Text>
      <Text style={styles.smallMuted}>Not taught yet</Text>
    </View>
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
  const [chaptersWidth, setChaptersWidth] = useState(0);
  const chapterWidth =
    chaptersWidth > 0
      ? (chaptersWidth - CHAPTER_GAP * 3) / VISIBLE_CHAPTERS
      : undefined;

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

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chaptersScroll}
        contentContainerStyle={styles.chapters}
        onLayout={(event) => setChaptersWidth(event.nativeEvent.layout.width)}
      >
        {ANALYTICS_CHAPTERS.map((item) => {
          const selected = item.name === selectedChapter;
          const score = getChapterScore(item);
          return item.lectures.length ? (
            <Pressable
              key={item.name}
              style={[
                styles.chapterBox,
                styles.chapter,
                chapterWidth != null && { width: chapterWidth },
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
              width={chapterWidth}
            />
          );
        })}
      </ScrollView>

      <UnderstandingChart
        chapter={chapter}
        selectedLecture={selectedLecture}
        onSelectLecture={onSelectLecture}
      />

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
    padding: 20,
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
  chaptersScroll: {
    flexGrow: 0,
    flexShrink: 0,
  },
  chapters: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: CHAPTER_GAP,
  },
  chapterBox: {
    flexShrink: 0,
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
  untaughtOutline: {
    ...StyleSheet.absoluteFillObject,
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
  },
  scoreBlock: {
    width: SCORE_BLOCK_WIDTH,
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
