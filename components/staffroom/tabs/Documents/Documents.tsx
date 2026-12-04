import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import {
  getDocumentsForClass,
  type DocumentDemo,
  type DocumentSource,
} from '@/demoData/documentsDemoData';
import ChapterFilter from '@/components/staffroom/tabs/Documents/ChapterFilter';

const COL = {
  inset: 8,
  name: 356,
  source: 100,
  lecture: 220,
  added: 120,
  sent: 140,
  menu: 48,
} as const;

const COLUMNS = [
  { label: 'Name', width: COL.name },
  { label: 'Source', width: COL.source },
  { label: 'Lecture', width: COL.lecture },
  { label: 'Added', width: COL.added },
  { label: 'Sent', width: COL.sent },
] as const;

type DocumentsFilter = 'All' | DocumentSource;

const FILTERS: { label: DocumentsFilter; width: number }[] = [
  { label: 'All', width: 48 },
  { label: 'Generated', width: 102 },
  { label: 'Uploaded', width: 96 },
];

const SOURCE_BADGE = {
  Generated: { backgroundColor: '#EAF7F0' },
  Uploaded: { backgroundColor: '#F1EFEA' },
} as const;

const DocumentRow = ({
  item,
  showDivider,
}: {
  item: DocumentDemo;
  showDivider: boolean;
}) => (
  <View style={[styles.rowBase, styles.row]}>
    <View style={styles.nameCol}>
      <View style={styles.thumb}>
        <SvgLoader
          svgFilePath="document"
          width={20}
          height={20}
          color="#4A4844"
        />
      </View>
      <Text style={styles.nameText} numberOfLines={1}>
        {item.name}
      </Text>
    </View>
    <View style={styles.sourceCol}>
      <View style={[styles.sourceBadge, SOURCE_BADGE[item.source]]}>
        <Text style={styles.sourceBadgeText}>{item.source}</Text>
      </View>
    </View>
    <Text style={[styles.cellText, { width: COL.lecture }]} numberOfLines={1}>
      {item.lecture}
    </Text>
    <Text style={[styles.cellText, { width: COL.added }]} numberOfLines={1}>
      {item.added}
    </Text>
    <Text style={[styles.cellText, { width: COL.sent }]} numberOfLines={1}>
      {item.sent}
    </Text>
    <View style={styles.menuBox}>
      <SvgLoader
        svgFilePath="dottedMenu"
        width={20}
        height={20}
        color="#1F1E1C"
      />
    </View>
    {showDivider ? <View style={styles.rowDivider} pointerEvents="none" /> : null}
  </View>
);

type Props = {
  classId: string;
};

const Documents = ({ classId }: Props) => {
  const [selectedFilter, setSelectedFilter] = useState<DocumentsFilter>('All');
  const [selectedChapterNumber, setSelectedChapterNumber] = useState<
    number | null
  >(null);

  useEffect(() => {
    setSelectedChapterNumber(null);
  }, [classId]);

  const documents = useMemo(
    () =>
      getDocumentsForClass(classId).filter((doc) => {
        const sourceOk =
          selectedFilter === 'All' || doc.source === selectedFilter;
        const chapterOk =
          selectedChapterNumber == null ||
          doc.chapterNumber === selectedChapterNumber;
        return sourceOk && chapterOk;
      }),
    [classId, selectedFilter, selectedChapterNumber],
  );

  return (
    <View style={styles.panel}>
      <View style={styles.header}>
        <ChapterFilter
          classId={classId}
          sourceFilter={selectedFilter}
          selectedChapterNumber={selectedChapterNumber}
          onSelectChapter={setSelectedChapterNumber}
        />
        <View style={styles.filters}>
          {FILTERS.map((filter) => {
            const active = selectedFilter === filter.label;
            return (
              <Pressable
                key={filter.label}
                onPress={() => setSelectedFilter(filter.label)}
                style={[
                  styles.chip,
                  { width: filter.width },
                  active ? styles.chipActive : styles.chipIdle,
                ]}
              >
                <Text
                  style={[styles.chipText, active && styles.chipTextActive]}
                >
                  {filter.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={styles.metaText}>
          {documents.length} documents · newest first
        </Text>
      </View>

      <View style={[styles.rowBase, styles.labelRow]}>
        {COLUMNS.map((column) => (
          <Text
            key={column.label}
            style={[styles.labelText, { width: column.width }]}
          >
            {column.label}
          </Text>
        ))}
        <View style={styles.menuBox} />
      </View>
      <View style={styles.divider} />

      <FlatList
        style={styles.list}
        data={documents}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <DocumentRow
            item={item}
            showDivider={index < documents.length - 1}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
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
  divider: {
    height: 1,
    backgroundColor: '#D9D7D0',
  },
  list: {
    flex: 1,
    minHeight: 0,
  },
  rowBase: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: COL.inset,
  },
  labelRow: {
    height: 40,
  },
  row: {
    height: 58,
  },
  rowDivider: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 8,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#D9D7D0',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  nameCol: {
    width: COL.name,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  thumb: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  sourceCol: {
    width: COL.source,
  },
  sourceBadge: {
    height: 24,
    paddingHorizontal: 8,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sourceBadgeText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#4A4844',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  cellText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  menuBox: {
    width: COL.menu,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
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
});

export default Documents;
