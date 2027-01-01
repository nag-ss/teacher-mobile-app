import React from 'react';
import { View, Text, Pressable, FlatList, StyleSheet } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import {
  ANALYTICS_WEAKEST_TOPICS,
  getWeakestTopics,
} from '@/demoData/analyticsDemoData';

const TOPIC_HEIGHT = 54;
const VISIBLE_TOPICS = 2;
const CARD_PADDING = 20;
const CARD_HEIGHT = CARD_PADDING * 2 + 16 + 8 + TOPIC_HEIGHT * VISIBLE_TOPICS;

const WeakestTopicsCard = ({ chapterName }: { chapterName: string }) => {
  const { label } = ANALYTICS_WEAKEST_TOPICS;
  const topics = getWeakestTopics(chapterName);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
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
      <FlatList
        style={styles.list}
        data={topics}
        keyExtractor={(item) => item.title}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable style={styles.topic}>
            <View style={styles.topicDot} />
            <View style={styles.topicText}>
              <Text style={styles.topicTitle} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={styles.meta} numberOfLines={1}>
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
  );
};

const styles = StyleSheet.create({
  card: {
    height: CARD_HEIGHT,
    flexShrink: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: CARD_PADDING,
    gap: 8,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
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
  list: {
    height: TOPIC_HEIGHT * VISIBLE_TOPICS,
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
    height: 20,
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  meta: {
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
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

export default WeakestTopicsCard;
