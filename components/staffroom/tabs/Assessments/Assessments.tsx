import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Pressable, FlatList } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import ChapterFilter from '@/components/staffroom/tabs/Assessments/ChapterFilter';
import ClassAverage from '@/components/staffroom/tabs/Assessments/ClassAverage';
import AssessmentStudents from '@/components/staffroom/tabs/Assessments/AssessmentStudents';
import {
  getAssessmentsForClass,
  getAssessmentSummaryForClass,
  type AssessmentDemo,
  type AssessmentKind,
} from '@/demoData/assessmentsDemoData';

type AssessmentsFilter = 'All' | AssessmentKind;

const FILTERS: { value: AssessmentsFilter; width: number }[] = [
  { value: 'All', width: 48 },
  { value: 'Quiz', width: 64 },
  { value: 'Notebook Check', width: 148 },
];

const BAR_COLORS = ['#1F1E1C', '#CFCBC2', '#9C988F'] as const;

type Props = {
  classId: string;
};

const AssessmentRow = ({
  item,
  showDivider,
  onOpen,
}: {
  item: AssessmentDemo;
  showDivider: boolean;
  onOpen: () => void;
}) => {
  const isNotebook = item.kind === 'Notebook Check';

  return (
    <Pressable style={styles.row} onPress={onOpen}>
      <View style={[styles.thumb, isNotebook && styles.thumbNotebook]}>
        <SvgLoader
          svgFilePath={isNotebook ? 'assessmentNotebook' : 'assessmentQuiz'}
          width={20}
          height={20}
        />
      </View>

      <View style={styles.titleCol}>
        <Text style={styles.titleText} numberOfLines={1}>
          {item.kind} · {item.title}
        </Text>
        <Text style={styles.mutedText} numberOfLines={1}>
          Lecture {item.lectureNumber} · {item.topic} · {item.date}
        </Text>
      </View>

      <View style={styles.stats}>
        <Text style={styles.tookText} numberOfLines={1}>
          {item.took} of {item.total} took it
        </Text>

        <View style={styles.bar}>
          {item.distribution.map((weight, index) => (
            <View
              key={index}
              style={[
                styles.barSegment,
                { flex: weight, backgroundColor: BAR_COLORS[index] },
              ]}
            />
          ))}
        </View>

        <View style={styles.averageWithChevron}>
          <Text style={styles.averageText}>{item.average}%</Text>
          <View style={styles.chevronBox}>
            <SvgLoader
              svgFilePath="rightChevron"
              width={16}
              height={16}
              color="#6F6C66"
            />
          </View>
        </View>
      </View>

      {showDivider ? <View style={styles.rowDivider} /> : null}
    </Pressable>
  );
};

type AssessmentsProps = Props & {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

const Assessments = ({ classId, selectedId, onSelect }: AssessmentsProps) => {
  const [selectedFilter, setSelectedFilter] =
    useState<AssessmentsFilter>('All');
  const [selectedChapterNumber, setSelectedChapterNumber] = useState<
    number | null
  >(null);

  useEffect(() => {
    setSelectedChapterNumber(null);
    setSelectedFilter('All');
    onSelect(null);
  }, [classId]);

  const summary = getAssessmentSummaryForClass(classId);

  const assessments = useMemo(
    () =>
      getAssessmentsForClass(classId).filter((item) => {
        const kindOk =
          selectedFilter === 'All' || item.kind === selectedFilter;
        const chapterOk =
          selectedChapterNumber == null ||
          item.chapterNumber === selectedChapterNumber;
        return kindOk && chapterOk;
      }),
    [classId, selectedFilter, selectedChapterNumber],
  );

  if (selectedId) {
    return (
      <View style={styles.detail}>
        <ClassAverage />
        <AssessmentStudents />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerBox}>
        <View style={styles.summary}>
          <Text style={styles.labelText}>{summary.label}</Text>
          <Text style={styles.valueText}>{summary.average}%</Text>
        </View>
        <Text style={styles.insightText}>{summary.insight}</Text>
      </View>

      <View style={styles.bodyBox}>
        <View style={styles.header}>
          <ChapterFilter
            classId={classId}
            kindFilter={selectedFilter}
            selectedChapterNumber={selectedChapterNumber}
            onSelectChapter={setSelectedChapterNumber}
          />
          <View style={styles.filters}>
            {FILTERS.map((filter) => {
              const active = selectedFilter === filter.value;
              return (
                <Pressable
                  key={filter.value}
                  onPress={() => setSelectedFilter(filter.value)}
                  style={[
                    styles.chip,
                    { width: filter.width },
                    active ? styles.chipActive : styles.chipIdle,
                  ]}
                >
                  <Text
                    style={[styles.chipText, active && styles.chipTextActive]}
                  >
                    {filter.value}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <Text style={styles.metaText}>
            {assessments.length} · newest first
          </Text>
        </View>

        <FlatList
          style={styles.list}
          data={assessments}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <AssessmentRow
              item={item}
              showDivider={index < assessments.length - 1}
              onOpen={() => onSelect(item.id)}
            />
          )}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 0,
    gap: 16,
  },
  headerBox: {
    height: 96,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 40,
  },
  summary: {
    height: 58,
    gap: 6,
    justifyContent: 'center',
  },
  labelText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  valueText: {
    fontSize: 28,
    lineHeight: 28,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  insightText: {
    flex: 1,
    minWidth: 0,
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  bodyBox: {
    flex: 1,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    padding: 20,
  },
  header: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  filters: {
    flexDirection: 'row',
    gap: 6,
  },
  chip: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipIdle: {
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  chipActive: {
    backgroundColor: '#1F1E1C',
  },
  chipText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  metaText: {
    marginLeft: 'auto',
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  list: {
    flex: 1,
    minHeight: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  rowDivider: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 1,
    backgroundColor: '#E4E2DC',
  },
  thumb: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#1F1E1C',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  thumbNotebook: {
    backgroundColor: '#E9E7E1',
  },
  titleCol: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  titleText: {
    fontSize: 16,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  mutedText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 0,
    gap: 56,
  },
  tookText: {
    width: 140,
    flexShrink: 0,
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
    textAlign: 'right',
  },
  bar: {
    width: 120,
    height: 8,
    flexDirection: 'row',
    flexShrink: 0,
    gap: 2,
  },
  barSegment: {
    height: '100%',
    borderRadius: 999,
  },
  averageWithChevron: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 0,
    gap: 8,
  },
  averageText: {
    width: 48,
    flexShrink: 0,
    textAlign: 'right',
    fontSize: 16,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
  },
  chevronBox: {
    width: 16,
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detail: {
    flex: 1,
    minHeight: 0,
    flexDirection: 'row',
    gap: 16,
  },
});

export default Assessments;
