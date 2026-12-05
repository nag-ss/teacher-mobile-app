import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { getClassPlanForClass } from '@/demoData/overviewDemoData';

type Props = {
  classId: string;
};

const ClassPlan = ({ classId }: Props) => {
  const plan = getClassPlanForClass(classId);

  return (
    <View style={styles.panel}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Plan</Text>
        <Pressable style={styles.openPlan}>
          <Text style={styles.openPlanText}>Open Plan</Text>
          <SvgLoader
            svgFilePath="rightChevronBold"
            width={12}
            height={12}
            color="#1F1E1C"
            style={{ marginTop: 2 }}
          />
        </Pressable>
      </View>

      <View style={styles.progressBlock}>
        <View style={styles.topicRow}>
          <Text style={styles.topicLabel} numberOfLines={1}>
            {plan.topicLabel}
          </Text>
          <Text style={styles.taughtLabel}>{plan.taughtLabel}</Text>
        </View>
        <View style={styles.progressTrack}>
          <View
            style={[styles.progressFill, { width: `${plan.progress * 100}%` }]}
          />
        </View>
      </View>

      <View style={styles.pill}>
        <Text style={styles.pillText}>{plan.chaptersDoneLabel}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    flex: 327,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    gap: 20,
  },
  header: {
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
  openPlan: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  openPlanText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  progressBlock: {
    gap: 10,
  },
  topicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topicLabel: {
    flex: 1,
    minWidth: 0,
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  taughtLabel: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E4E1D9',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#1F1E1C',
  },
  pill: {
    alignSelf: 'flex-start',
    height: 28,
    paddingHorizontal: 10,
    borderRadius: 14,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});

export default ClassPlan;
