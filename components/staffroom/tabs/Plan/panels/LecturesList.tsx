import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Modal,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import SvgLoader from '@/utils/SvgLoader';
import EditLectureModal from '@/components/staffroom/Modals/EditLectureModal';
import AddLectureModal from '@/components/staffroom/Modals/AddLectureModal';
import DeleteLectureModal from '@/components/staffroom/Modals/DeleteLectureModal';
import { useAnchorMenu } from '@/components/staffroom/hooks/useAnchorMenu';
import { STAFF_ROOM_STATE_META } from '@/components/staffroom/StaffRoom';
import { type PlanLectureDemo } from '@/demoData/planDemoData';

const LECTURE_MENU = [
  { id: 'edit' as const, label: 'Edit', icon: 'editPen' as const, variant: 'default' as const },
  { id: 'delete' as const, label: 'Delete', icon: 'bin' as const, variant: 'danger' as const },
];

const MENU_WIDTH = 256;
const MENU_WIDTH_SINGLE = 360;
const MENU_HEIGHT = 114;
const LECTURE_ROW_HEIGHT = 64;
const LECTURE_ROW_GAP = 8;
const LECTURE_LIST_MAX_HEIGHT =
  LECTURE_ROW_HEIGHT * 6 + LECTURE_ROW_GAP * 5;

type Props = {
  classId: string;
  chapterNumber: number;
  lectures: PlanLectureDemo[];
  summary: string;
  chapterTitle: string;
  focusLectureNumber?: number;
  onUpdateLectureTitle: (lectureNumber: number, title: string) => void;
  onAddLecture: (title: string, afterLectureNumber: number | null) => void;
  onDeleteLecture: (lectureNumber: number) => void;
};

const LecturesList = ({
  classId,
  chapterNumber,
  lectures,
  summary,
  chapterTitle,
  focusLectureNumber,
  onUpdateLectureTitle,
  onAddLecture,
  onDeleteLecture,
}: Props) => {
  const navigation = useNavigation<any>();
  const whiteBoxRef = useRef<View>(null);
  const listRef = useRef<ScrollView>(null);
  const {
    activeKey: menuLectureNumber,
    menuPos,
    isOpen: menuOpen,
    open,
    close,
    setAnchorRef,
  } = useAnchorMenu<number>();
  const [editingLecture, setEditingLecture] = useState<PlanLectureDemo | null>(
    null,
  );
  const [deletingLecture, setDeletingLecture] = useState<PlanLectureDemo | null>(
    null,
  );
  const [addModalOpen, setAddModalOpen] = useState(false);

  const singleLecture = lectures.length === 1;
  const menuWidth = singleLecture ? MENU_WIDTH_SINGLE : MENU_WIDTH;

  useEffect(() => {
    close();
  }, [chapterTitle, close]);

  useEffect(() => {
    if (focusLectureNumber == null) return;

    const index = lectures.findIndex(
      (lecture) => lecture.number === focusLectureNumber,
    );
    if (index < 0) return;

    const y = index * (LECTURE_ROW_HEIGHT + LECTURE_ROW_GAP);
    requestAnimationFrame(() => {
      listRef.current?.scrollTo({ y, animated: true });
    });
  }, [focusLectureNumber, lectures]);

  const openEditModal = () => {
    const lecture = lectures.find((item) => item.number === menuLectureNumber);
    setEditingLecture(lecture ?? null);
    close();
  };

  const openDeleteModal = () => {
    const lecture = lectures.find((item) => item.number === menuLectureNumber);
    setDeletingLecture(lecture ?? null);
    close();
  };

  return (
    <>
      <View ref={whiteBoxRef} collapsable={false} style={styles.panel}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Lectures</Text>
          <Text style={styles.headerMeta}>{summary}</Text>
        </View>

        <View style={styles.content}>
          <ScrollView
            ref={listRef}
            style={styles.list}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          >
            {lectures.map((lecture) => {
              const selected = menuLectureNumber === lecture.number;
              const statusMeta = STAFF_ROOM_STATE_META[lecture.status];
              const canPrep = lecture.status === 'unpreped';

              return (
                <Pressable
                  key={lecture.number}
                  onPress={() => {
                    if (canPrep) {
                      navigation.navigate('prep-class', {
                        classId,
                        chapterNumber,
                        lectureNumber: lecture.number,
                      });
                    }
                  }}
                  style={({ pressed }) => [
                    styles.lectureCard,
                    selected && styles.lectureCardSelected,
                    pressed && styles.lectureCardPressed,
                  ]}
                >
                  <View style={styles.circle}>
                    <Text style={styles.circleText}>{lecture.number}</Text>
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
                        <View key={tag} style={styles.tag}>
                          <Text style={styles.tagText}>{tag}</Text>
                        </View>
                      ))}
                    </View>
                  </View>

                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: statusMeta.badgeBackground },
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        { color: statusMeta.badgeTextColor },
                      ]}
                    >
                      {statusMeta.statusLabel}
                    </Text>
                  </View>

                  <View
                    ref={(node) => setAnchorRef(lecture.number, node)}
                    style={styles.menuWrap}
                    collapsable={false}
                  >
                    <Pressable
                      style={styles.menuButton}
                      hitSlop={8}
                      onPress={() =>
                        open(lecture.number, menuWidth, {
                          menuHeight: MENU_HEIGHT,
                          whiteBox: whiteBoxRef.current,
                        })
                      }
                    >
                      <SvgLoader
                        svgFilePath="dottedMenu"
                        width={20}
                        height={20}
                        color={selected ? '#1F1E1C' : undefined}
                      />
                    </Pressable>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>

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
        onRequestClose={close}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={close} />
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
                      : close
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
    maxHeight: LECTURE_LIST_MAX_HEIGHT,
    flexGrow: 0,
  },
  listContent: {
    gap: LECTURE_ROW_GAP,
  },
  lectureCard: {
    height: LECTURE_ROW_HEIGHT,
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
  lectureCardPressed: {
    backgroundColor: '#F6F5F1',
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
  tagText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#4A4844',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  statusBadge: {
    width: 96,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  statusText: {
    fontSize: 10,
    lineHeight: 14,
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
    textAlign: 'center',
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
