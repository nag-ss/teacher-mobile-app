import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import {
  DEMO_PLAN_LECTURES,
  PLAN_LECTURES_SUMMARY,
} from '@/demoData/planDemoData';

const LecturesList = () => (
  <View style={styles.panel}>
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Lectures</Text>
      <Text style={styles.headerMeta}>{PLAN_LECTURES_SUMMARY}</Text>
    </View>

    <View style={styles.content}>
      <View style={styles.list}>
        {DEMO_PLAN_LECTURES.map((lecture) => (
          <View key={lecture.number} style={styles.lectureCard}>
            <View style={styles.circle}>
              <Text style={styles.circleText}>{lecture.number}</Text>
            </View>

            <View style={styles.titleBlock}>
              <Text style={styles.title} numberOfLines={1}>
                {lecture.title}
              </Text>
              <View style={styles.tagsRow}>
                {lecture.tags.map((tag) => (
                  <View key={tag} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.menuWrap}>
              <SvgLoader svgFilePath="dottedMenu" width={20} height={20} />
            </View>
          </View>
        ))}
      </View>

      <View style={styles.dashedBox}>
        <SvgLoader svgFilePath="plus" width={16} height={16} />
        <Text style={styles.addTitle}>Add a lecture</Text>
        <Text style={styles.addHint}>you choose where it goes</Text>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  panel: {
    flex: 696,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    padding: 20,
    gap: 8,
  },
  header: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_600SemiBold',
    includeFontPadding: false,
  },
  headerMeta: {
    fontSize: 12,
    lineHeight: 15,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  content: {
    flex: 1,
    minHeight: 0,
    justifyContent: 'space-between',
  },
  list: {
    flex: 1,
    minHeight: 0,
    gap: 8,
  },
  dashedBox: {
    height: 48,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderStyle: 'dashed',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
  },
  addTitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  addHint: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  lectureCard: {
    height: 64,
    borderWidth: 1,
    borderColor: '#EDEBE6',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
  },
  circle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleText: {
    fontSize: 12,
    lineHeight: 15,
    color: '#8A8880',
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
  },
  titleBlock: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  title: {
    fontSize: 14,
    lineHeight: 20,
    color: '#8A8880',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tag: {
    height: 24,
    justifyContent: 'center',
    paddingHorizontal: 12,
    backgroundColor: '#F1EFEA',
    borderRadius: 12,
  },
  tagText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#4A4844',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  menuWrap: {
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default LecturesList;
