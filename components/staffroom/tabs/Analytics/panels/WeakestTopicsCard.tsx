import React from 'react';
import { View, Text, Pressable, FlatList, StyleSheet } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { ANALYTICS_WEAKEST_TOPICS } from '@/demoData/analyticsDemoData';

const TOPIC_HEIGHT = 56;

const WeakestTopicsCard = () => {
  const { label, topics } = ANALYTICS_WEAKEST_TOPICS;

  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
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
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    gap: 8,
  },
  label: {
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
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
  topicsList: {
    flex: 1,
    minHeight: 0,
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

export default WeakestTopicsCard;
