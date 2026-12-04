import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Modal,
  Dimensions,
  type View as RNView,
} from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import EditLectureModal from '@/components/staffroom/Modals/EditLectureModal';
import AddLectureModal from '@/components/staffroom/Modals/AddLectureModal';
import DeleteLectureModal from '@/components/staffroom/Modals/DeleteLectureModal';
import { type PlanLectureDemo } from '@/demoData/planDemoData';

const LECTURE_MENU = [
  { id: 'edit' as const, label: 'Edit', icon: 'editPen' as const, variant: 'default' as const },
  { id: 'delete' as const, label: 'Delete', icon: 'bin' as const, variant: 'danger' as const },
];

const MENU_WIDTH = 256;
const MENU_WIDTH_SINGLE = 360;
const MENU_HEIGHT = 114;

type Props = {
  lectures: PlanLectureDemo[];
  summary: string;
  chapterTitle: string;
  onUpdateLectureTitle: (lectureNumber: number, title: string) => void;
  onAddLecture: (title: string, afterLectureNumber: number | null) => void;
  onDeleteLecture: (lectureNumber: number) => void;
};

const LecturesList = ({
  lectures,
  summary,
  chapterTitle,
  onUpdateLectureTitle,
  onAddLecture,
  onDeleteLecture,
}: Props) => {
  const [menuLectureNumber, setMenuLectureNumber] = useState<number | null>(
    null,
  );
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0 });
  const [editingLecture, setEditingLecture] = useState<PlanLectureDemo | null>(
    null,
  );
  const [deletingLecture, setDeletingLecture] = useState<PlanLectureDemo | null>(
    null,
  );
  const [addModalOpen, setAddModalOpen] = useState(false);
  const menuAnchorRefs = useRef<Record<number, RNView | null>>({});

  const lectureCount = lectures.length;
  const singleLecture = lectureCount === 1;
  const menuWidth = singleLecture ? MENU_WIDTH_SINGLE : MENU_WIDTH;
  const lastLectureNumber = lectures[lectureCount - 1]?.number;
  const menuOpen = menuLectureNumber != null;

  useEffect(() => {
    setMenuLectureNumber(null);
  }, [chapterTitle]);

  const closeMenu = () => setMenuLectureNumber(null);

  const openEditModal = () => {
    const lecture = lectures.find((item) => item.number === menuLectureNumber);
    setEditingLecture(lecture ?? null);
    closeMenu();
  };

  const openDeleteModal = () => {
    const lecture = lectures.find((item) => item.number === menuLectureNumber);
    setDeletingLecture(lecture ?? null);
    closeMenu();
  };

  const openMenu = (lectureNumber: number) => {
    const anchor = menuAnchorRefs.current[lectureNumber];
    if (!anchor) return;

    // With one lecture, always open below; otherwise open above only for the last row.
    const openAbove = !singleLecture && lectureNumber === lastLectureNumber;

    anchor.measureInWindow((x, y, width, height) => {
      const screenWidth = Dimensions.get('window').width;
      const edgePad = 16;
      const preferredLeft = x + width - menuWidth;
      const maxLeft = Math.max(edgePad, screenWidth - menuWidth - edgePad);
      const left = Math.min(Math.max(edgePad, preferredLeft), maxLeft);

      setMenuPos({
        top: openAbove ? y - MENU_HEIGHT + 8 : y + height - 8,
        left,
      });
      setMenuLectureNumber(lectureNumber);
    });
  };

  return (
    <>
      <View style={styles.panel}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Lectures</Text>
          <Text style={styles.headerMeta}>{summary}</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.list}>
            {lectures.map((lecture) => {
              const selected = menuLectureNumber === lecture.number;

              return (
                <View
                  key={lecture.number}
                  style={[
                    styles.lectureCard,
                    selected && styles.lectureCardSelected,
                  ]}
                >
                  <View
                    style={[styles.circle, selected && styles.circleSelected]}
                  >
                    <Text
                      style={[
                        styles.circleText,
                        selected && styles.circleTextSelected,
                      ]}
                    >
                      {lecture.number}
                    </Text>
                  </View>

                  <View style={styles.titleBlock}>
                    <Text
                      style={[styles.title, selected && styles.textSelected]}
                      numberOfLines={1}
                    >
                      {lecture.title}
                    </Text>
                    <View style={styles.tagsRow}>
                      {lecture.tags.map((tag) => (
                        <View
                          key={tag}
                          style={[styles.tag, selected && styles.tagSelected]}
                        >
                          <Text
                            style={[
                              styles.tagText,
                              selected && styles.tagTextSelected,
                            ]}
                          >
                            {tag}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>

                  <View
                    ref={(node) => {
                      menuAnchorRefs.current[lecture.number] = node;
                    }}
                    style={styles.menuWrap}
                    collapsable={false}
                  >
                    <Pressable
                      style={styles.menuButton}
                      hitSlop={8}
                      onPress={() => openMenu(lecture.number)}
                    >
                      <SvgLoader
                        svgFilePath="dottedMenu"
                        width={20}
                        height={20}
                        color={selected ? '#1F1E1C' : undefined}
                      />
                    </Pressable>
                  </View>
                </View>
              );
            })}
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.dashedBox,
              pressed && styles.dashedBoxPressed,
            ]}
            onPress={() => setAddModalOpen(true)}
          >
            <SvgLoader svgFilePath="plus" width={16} height={16} />
            <Text style={styles.addTitle}>Add a lecture</Text>
            <Text style={styles.addHint}>you choose where it goes</Text>
          </Pressable>
        </View>
      </View>

      <Modal
        transparent
        visible={menuOpen}
        animationType="none"
        onRequestClose={closeMenu}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={closeMenu} />
        <View
          style={[
            styles.menu,
            { width: menuWidth },
            singleLecture && styles.menuSingle,
            menuPos,
          ]}
        >
          {LECTURE_MENU.map((item) => {
            const deleteDisabled = item.id === 'delete' && singleLecture;
            const label = deleteDisabled
              ? 'Delete · a chapter needs at least one lecture'
              : item.label;

            return (
              <Pressable
                key={item.id}
                style={({ pressed }) => [
                  styles.menuItem,
                  deleteDisabled && styles.menuItemDisabled,
                  pressed && !deleteDisabled && styles.menuItemPressed,
                ]}
                disabled={deleteDisabled}
                onPress={
                  item.id === 'edit'
                    ? openEditModal
                    : item.id === 'delete'
                      ? openDeleteModal
                      : closeMenu
                }
              >
                <SvgLoader
                  svgFilePath={item.icon}
                  width={20}
                  height={20}
                  color={deleteDisabled ? '#B5B2AA' : undefined}
                />
                <Text
                  style={[
                    styles.menuText,
                    item.variant === 'danger' &&
                      !deleteDisabled &&
                      styles.menuTextDanger,
                    deleteDisabled && styles.menuTextDisabled,
                  ]}
                >
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </Modal>

      <EditLectureModal
        visible={editingLecture != null}
        initialTitle={editingLecture?.title ?? ''}
        subtitle={`${chapterTitle} · lecture ${editingLecture?.number ?? ''}`}
        onClose={() => setEditingLecture(null)}
        onSave={(title) => {
          if (editingLecture) {
            onUpdateLectureTitle(editingLecture.number, title.trim());
          }
          setEditingLecture(null);
        }}
      />
      <AddLectureModal
        visible={addModalOpen}
        chapterTitle={chapterTitle}
        lectures={lectures}
        onClose={() => setAddModalOpen(false)}
        onSave={(title, afterLectureNumber) => {
          if (!title) return;
          onAddLecture(title, afterLectureNumber);
          setAddModalOpen(false);
        }}
      />
      <DeleteLectureModal
        visible={deletingLecture != null}
        lectureTitle={deletingLecture?.title ?? ''}
        subtitle={`${chapterTitle} · lecture ${deletingLecture?.number ?? ''}`}
        onClose={() => setDeletingLecture(null)}
        onConfirm={() => {
          if (deletingLecture) {
            onDeleteLecture(deletingLecture.number);
          }
          setDeletingLecture(null);
        }}
      />
    </>
  );
};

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
  },
  list: {
    flex: 1,
    minHeight: 0,
    gap: 8,
  },
  lectureCard: {
    height: 64,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
  },
  lectureCardSelected: {
    backgroundColor: '#F6F5F1',
    borderColor: '#D9D7D0',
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
  textSelected: {
    color: '#1F1E1C',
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
  tagSelected: {
    backgroundColor: '#1F1E1C',
  },
  tagText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#4A4844',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  tagTextSelected: {
    color: '#FFFFFF',
  },
  menuWrap: {
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dashedBox: {
    height: 48,
    marginTop: 'auto',
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderStyle: 'dashed',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
  },
  dashedBoxPressed: {
    backgroundColor: '#F6F5F1',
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
  menu: {
    position: 'absolute',
    height: MENU_HEIGHT,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    justifyContent: 'center',
    gap: 4,
    shadowColor: '#1F1E1C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  menuSingle: {
    height: 'auto',
    minHeight: MENU_HEIGHT,
  },
  menuItem: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  menuItemDisabled: {
    height: 'auto',
    minHeight: 40,
    alignItems: 'center',
    paddingVertical: 10,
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
  menuTextDisabled: {
    color: '#B5B2AA',
  },
});

export default LecturesList;
