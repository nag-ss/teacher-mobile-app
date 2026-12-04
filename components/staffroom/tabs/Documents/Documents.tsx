import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Modal,
  type View as RNView,
} from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import {
  getDocumentsForClass,
  type DocumentDemo,
  type DocumentSource,
} from '@/demoData/documentsDemoData';
import ChapterFilter from '@/components/staffroom/tabs/Documents/ChapterFilter';
import { useAnchorMenu } from '@/components/staffroom/hooks/useAnchorMenu';
import DeleteLectureModal from '@/components/staffroom/Modals/DeleteLectureModal';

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

const MENU_WIDTH = 256;
const MENU_HEIGHT = 210;

const DOCUMENT_MENU = [
  { id: 'open' as const, label: 'Open', icon: 'open' as const },
  { id: 'download' as const, label: 'Download', icon: 'classDetailDownArrow' as const },
  { id: 'goToLecture' as const, label: 'Go to lecture', icon: 'rightChevron' as const },
  { id: 'delete' as const, label: 'Delete', icon: 'bin' as const },
];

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
  selected,
  menuAnchorRef,
  onOpenMenu,
}: {
  item: DocumentDemo;
  showDivider: boolean;
  selected: boolean;
  menuAnchorRef: (node: RNView | null) => void;
  onOpenMenu: () => void;
}) => (
  <View style={[styles.rowBase, styles.row, selected && styles.rowSelected]}>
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
    <View
      ref={menuAnchorRef}
      style={styles.menuBox}
      collapsable={false}
    >
      <Pressable style={styles.menuButton} hitSlop={8} onPress={onOpenMenu}>
        <SvgLoader
          svgFilePath="dottedMenu"
          width={20}
          height={20}
          color="#1F1E1C"
        />
      </Pressable>
    </View>
    {showDivider ? <View style={styles.rowDivider} pointerEvents="none" /> : null}
  </View>
);

type Props = {
  classId: string;
  onGoToLecture?: (chapterNumber: number, lectureNumber: number) => void;
};

const Documents = ({ classId, onGoToLecture }: Props) => {
  const [selectedFilter, setSelectedFilter] = useState<DocumentsFilter>('All');
  const [selectedChapterNumber, setSelectedChapterNumber] = useState<
    number | null
  >(null);
  const [classDocuments, setClassDocuments] = useState(() =>
    getDocumentsForClass(classId),
  );
  const [deletingDoc, setDeletingDoc] = useState<DocumentDemo | null>(null);
  const whiteBoxRef = useRef<View>(null);
  const {
    activeKey: menuDocId,
    menuPos,
    open,
    close,
    setAnchorRef,
  } = useAnchorMenu<string>();

  useEffect(() => {
    setSelectedChapterNumber(null);
    setClassDocuments(getDocumentsForClass(classId));
    setDeletingDoc(null);
    close();
  }, [classId, close]);

  const documents = useMemo(
    () =>
      classDocuments.filter((doc) => {
        const sourceOk =
          selectedFilter === 'All' || doc.source === selectedFilter;
        const chapterOk =
          selectedChapterNumber == null ||
          doc.chapterNumber === selectedChapterNumber;
        return sourceOk && chapterOk;
      }),
    [classDocuments, selectedFilter, selectedChapterNumber],
  );

  const menuDoc = classDocuments.find((doc) => doc.id === menuDocId) ?? null;
  const menuLectureNumber =
    menuDoc?.lecture.match(/Lecture\s+(\d+)/i)?.[1] ?? null;

  const openDeleteModal = () => {
    setDeletingDoc(menuDoc);
    close();
  };

  const goToLecture = () => {
    if (!menuDoc) {
      close();
      return;
    }
    const lectureNumber = Number(
      menuDoc.lecture.match(/Lecture\s+(\d+)/i)?.[1],
    );
    close();
    onGoToLecture?.(
      menuDoc.chapterNumber,
      Number.isFinite(lectureNumber) ? lectureNumber : 1,
    );
  };

  return (
    <View ref={whiteBoxRef} collapsable={false} style={styles.panel}>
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
            selected={menuDocId === item.id}
            menuAnchorRef={(node) => setAnchorRef(item.id, node)}
            onOpenMenu={() =>
              open(item.id, MENU_WIDTH, {
                menuHeight: MENU_HEIGHT,
                whiteBox: whiteBoxRef.current,
              })
            }
          />
        )}
        showsVerticalScrollIndicator={false}
      />

      <Modal
        transparent
        visible={menuDocId != null}
        animationType="none"
        onRequestClose={close}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={close} />
        <View style={[styles.menu, menuPos]}>
          {DOCUMENT_MENU.map((item) => {
            const label =
              item.id === 'goToLecture' && menuLectureNumber
                ? `Go to lecture ${menuLectureNumber}`
                : item.label;

            return (
              <Pressable
                key={item.id}
                style={({ pressed }) => [
                  styles.menuItem,
                  pressed && styles.menuItemPressed,
                ]}
                onPress={
                  item.id === 'delete'
                    ? openDeleteModal
                    : item.id === 'goToLecture'
                      ? goToLecture
                      : close
                }
              >
                <SvgLoader svgFilePath={item.icon} width={20} height={20} />
                <Text
                  style={[
                    styles.menuText,
                    item.id === 'delete' && styles.menuTextDanger,
                  ]}
                >
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </Modal>

      <DeleteLectureModal
        visible={deletingDoc != null}
        lectureTitle={deletingDoc?.name ?? ''}
        subtitle={`Document · ${
          deletingDoc?.lecture.match(/Lecture\s+\d+/i)?.[0] ??
          deletingDoc?.lecture ??
          ''
        }`}
        message={`It’s removed from ${
          deletingDoc?.lecture.match(/Lecture\s+\d+/i)?.[0]?.toLowerCase() ??
          'this lecture'
        } too. This can’t be undone.`}
        onClose={() => setDeletingDoc(null)}
        onConfirm={() => {
          if (deletingDoc) {
            setClassDocuments((prev) =>
              prev.filter((doc) => doc.id !== deletingDoc.id),
            );
          }
          setDeletingDoc(null);
        }}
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
  rowSelected: {
    backgroundColor: '#F6F5F1',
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
  menuButton: {
    width: 32,
    height: 32,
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
  menu: {
    position: 'absolute',
    width: MENU_WIDTH,
    height: MENU_HEIGHT,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    gap: 4,
    shadowColor: '#1F1E1C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  menuItem: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  menuItemPressed: {
    backgroundColor: '#F6F5F1',
  },
  menuText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  menuTextDanger: {
    color: '#9E2F25',
  },
});

export default Documents;
