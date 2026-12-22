import React, { useState } from 'react';
import { View, Text, Pressable, FlatList, StyleSheet } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import SvgLoader from '@/utils/SvgLoader';
import { ANALYTICS_CHAPTERS_GAPS } from '@/demoData/analyticsDemoData';

const CHAPTER_BOX_HEIGHT = 80;
const DOTTED_BOX_HEIGHT = 64;
const TOPIC_HEIGHT = 56;
const VISIBLE_TOPICS = 2;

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
      <Text style={styles.mutedSmall} numberOfLines={1}>
        {name}
      </Text>
      <Text style={styles.mutedSmall}>Not taught yet</Text>
    </View>
  );
};

const ChaptersGapsCard = () => {
  const { label, chapters, topicsLabel, topics } = ANALYTICS_CHAPTERS_GAPS;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={[styles.label, styles.headerLabel]}>{label}</Text>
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
        {chapters.map((chapter) =>
          chapter.score ? (
            <View key={chapter.name} style={[styles.chapterBox, styles.chapter]}>
              <Text style={styles.chapterName} numberOfLines={1}>
                {chapter.name}
              </Text>
              <Text style={styles.score}>{chapter.score}</Text>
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

      <View style={styles.topicsBlock}>
        <Text style={styles.label}>{topicsLabel}</Text>
        <FlatList
          style={styles.topicsList}
          data={topics}
          keyExtractor={(item) => item.title}
          showsVerticalScrollIndicator={false}
          getItemLayout={(_data, index) => ({
            length: TOPIC_HEIGHT,
            offset: index * TOPIC_HEIGHT,
            index,
          })}
          renderItem={({ item }) => (
            <Pressable style={styles.topic}>
              <View style={styles.topicDot} />
              <View style={styles.topicText}>
                <Text style={styles.topicTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.mutedSmall} numberOfLines={1}>
                  {item.meta}
                </Text>
              </View>
              <Text style={styles.topicScore}>{item.score}</Text>
              <SvgLoader
                svgFilePath="rightChevron"
                width={16}
                height={16}
                color="#8A8880"
              />
            </Pressable>
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 0,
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
  label: {
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  headerLabel: {
    flex: 1,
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
  mutedSmall: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  score: {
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
  topicsBlock: {
    flex: 1,
    minHeight: 0,
    justifyContent: 'flex-end',
    gap: 8,
  },
  topicsList: {
    maxHeight: TOPIC_HEIGHT * VISIBLE_TOPICS,
  },
  topic: {
    height: TOPIC_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E2DC',
  },
  topicDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D69A1E',
  },
  topicText: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  topicTitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  topicScore: {
    fontSize: 16,
    lineHeight: 20,
    color: '#87590A',
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
  },
});

export default ChaptersGapsCard;
