import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import Toast from '@/components/Toast/Toast';
import { type PlanChapterDemo } from '@/demoData/planDemoData';

type Props = {
  chapters: PlanChapterDemo[];
  selectedId: number;
  onSelect: (chapterNumber: number) => void;
  summary: string;
  toastMessage?: string | null;
};

const ChaptersList = ({
  chapters,
  selectedId,
  onSelect,
  summary,
  toastMessage = null,
}: Props) => {
  return (
    <View style={styles.slot}>
    <View style={styles.panel}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chapters</Text>
        <Text style={styles.headerMeta}>{summary}</Text>
      </View>

      <View style={styles.list}>
        {chapters.map((chapter) => {
          const selected = selectedId === chapter.number;

          return (
            <Pressable
              key={chapter.number}
              style={[styles.row, selected && styles.rowSelected]}
              onPress={() => onSelect(chapter.number)}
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
                ) : null}
                <Text style={[styles.meta, selected && styles.textSelected]}>
                  {chapter.meta}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <Toast message={toastMessage} />
    </View>
    </View>
  );
};

const styles = StyleSheet.create({
  slot: {
    flex: 676,
    minWidth: 0,
    minHeight: 0,
  },
  panel: {
    flex: 1,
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
  textSelected: {
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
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
