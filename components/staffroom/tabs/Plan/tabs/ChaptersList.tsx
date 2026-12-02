import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import {
  DEMO_PLAN_CHAPTERS,
  DEMO_PLAN_SKIPPED,
  PLAN_CHAPTERS_SUMMARY,
} from '@/demoData/planDemoData';

type SelectedId = number | 'skipped';

const ChaptersList = () => {
  const [selectedId, setSelectedId] = useState<SelectedId>(1);
  const skippedSelected = selectedId === 'skipped';

  return (
    <View style={styles.panel}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chapters</Text>
        <Text style={styles.headerMeta}>{PLAN_CHAPTERS_SUMMARY}</Text>
      </View>

      <View style={styles.list}>
        {DEMO_PLAN_CHAPTERS.map((chapter) => {
          const selected = selectedId === chapter.number;
          const meta =
            !chapter.done && selected ? chapter.selectedMeta : chapter.meta;

          return (
            <Pressable
              key={chapter.number}
              style={[styles.row, selected && styles.rowSelected]}
              onPress={() => setSelectedId(chapter.number)}
            >
              <View style={[styles.circle, selected && styles.circleSelected]}>
                <Text
                  style={[
                    styles.circleText,
                    selected && styles.circleTextSelected,
                  ]}
                >
                  {chapter.number}
                </Text>
              </View>

              <Text
                style={[styles.title, selected && styles.textSelected]}
                numberOfLines={1}
              >
                {chapter.title}
              </Text>

              <View style={styles.metaRow}>
                {chapter.done ? (
                  <SvgLoader
                    svgFilePath="liveCorrect"
                    width={14}
                    height={11}
                    color={selected ? '#1F1E1C' : '#6F6C66'}
                  />
                ) : selected ? (
                  <View style={styles.statusDot} />
                ) : null}
                <Text style={[styles.meta, selected && styles.textSelected]}>
                  {meta}
                </Text>
              </View>
            </Pressable>
          );
        })}

        <View style={styles.divider} />

        <Pressable
          style={[styles.row, skippedSelected && styles.rowSelected]}
          onPress={() => setSelectedId('skipped')}
        >
          <View style={styles.circle}>
            <SvgLoader
              svgFilePath="skipped"
              width={14}
              height={14}
              color={skippedSelected ? '#1F1E1C' : undefined}
            />
          </View>
          <Text
            style={[
              styles.title,
              styles.skippedTitle,
              skippedSelected && styles.textSelected,
            ]}
            numberOfLines={1}
          >
            {DEMO_PLAN_SKIPPED.title}
          </Text>
          <Text style={[styles.meta, skippedSelected && styles.textSelected]}>
            {DEMO_PLAN_SKIPPED.meta}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    flex: 452,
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
  list: {
    flex: 1,
    minHeight: 0,
    justifyContent: 'space-between',
  },
  row: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
  },
  rowSelected: {
    backgroundColor: '#F6F5F1',
    borderRadius: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#EDEBE6',
  },
  circle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleSelected: {
    backgroundColor: '#1F1E1C',
  },
  circleText: {
    fontSize: 12,
    lineHeight: 15,
    color: '#8A8880',
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
  },
  circleTextSelected: {
    color: '#FFFFFF',
  },
  title: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#8A8880',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  skippedTitle: {
    color: '#1F1E1C',
  },
  textSelected: {
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1F1E1C',
  },
  meta: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});

export default ChaptersList;
