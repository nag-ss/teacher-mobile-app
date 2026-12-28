import React, { useRef, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import SvgLoader from '@/utils/SvgLoader';
import { getQuizMeta } from '@/components/PrepClass/quizMeta';
import RowActionsMenu, {
  ROW_MENU_HEIGHT,
  ROW_MENU_WIDTH,
} from '@/components/PrepClass/RowActionsMenu';
import { useAnchorMenu } from '@/components/staffroom/hooks/useAnchorMenu';
import DeleteLectureModal from '@/components/staffroom/Modals/DeleteLectureModal';
import AddActivityPopup, {
  type AddActivityAnchor,
  type AddActivityOption,
} from '@/components/AddActivityPopup';
import AddQuizModal, {
  type NewQuizSettings,
} from '@/components/class-activities/modals/AddQuizModal';
import AddNotebookCheckModal, {
  type NewNotebookCheckSettings,
} from '@/components/class-activities/modals/AddNotebookCheckModal';
import AddDocumentModal, {
  DOCUMENT_KIND_LABELS,
  type GenerateDocumentSettings,
} from '@/components/class-activities/modals/AddDocumentModal';
import UploadPdfPanel, {
  type PickedPdf,
} from '@/components/class-activities/panels/UploadPdfPanel';
import PdfViewerModal from '@/components/PdfViewerModal';
import Toast from '@/components/Toast/Toast';
import { useToastMessage } from '@/components/Toast/useToastMessage';
import { type PrepClassItem } from '@/demoData/prepClassDemoData';
import {
  addPrepItem,
  deletePrepItem,
  getLectureKey,
  selectPrepClass,
  updatePrepItem,
  type PrepLecture,
} from '@/store/prepClassSlice';

/** How each item type looks in the list. */
const ITEM_UI = {
  lesson: { label: 'Lesson', icon: 'lesson', tone: 'light', height: 90 },
  quiz: { label: 'Quiz', icon: 'questionMark', tone: 'dark', height: 90 },
  notebook: { label: 'Notebook Check', icon: 'notebook', tone: 'light', height: 90 },
  document: { label: 'Document', icon: 'sheet', tone: 'outline', height: 74 },
} as const;

const TheClass = ({ classId, chapterNumber, lectureNumber }: PrepLecture) => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const panelRef = useRef<View>(null);
  const addRowRef = useRef<View>(null);
  const lectureKey = getLectureKey({ classId, chapterNumber, lectureNumber });
  // API: load this for the class and lecture when the screen opens.
  const { topic, durationMin, items } = useSelector(
    selectPrepClass(lectureKey),
  );
  const quizMin = items.reduce((sum, item) => sum + (item.minutes ?? 0), 0);
  const teachingMin = Math.max(0, durationMin - quizMin);
  const {
    activeKey: menuItemId,
    menuPos,
    isOpen: menuOpen,
    open: openItemMenu,
    close: closeItemMenu,
    setAnchorRef,
  } = useAnchorMenu<string>();
  const menuItem = items.find((item) => item.id === menuItemId) ?? null;
  const isDocument = menuItem?.type === 'document';
  const isLesson = menuItem?.type === 'lesson';
  const [viewingItem, setViewingItem] = useState<PrepClassItem | null>(null);
  const [editingNotebook, setEditingNotebook] = useState<PrepClassItem | null>(
    null,
  );
  const [deletingItem, setDeletingItem] = useState<PrepClassItem | null>(null);
  const [addAnchor, setAddAnchor] = useState<AddActivityAnchor | null>(null);
  const [addModal, setAddModal] = useState<AddActivityOption | null>(null);
  const [showUploadPanel, setShowUploadPanel] = useState(false);
  const { toastMessage, showToast } = useToastMessage();

  const openAddPopup = () => {
    addRowRef.current?.measureInWindow((x, y, _width, height) => {
      setAddAnchor({ x, y, height });
    });
  };

  // Let the popup close before the next modal opens.
  const onSelectActivity = (option: AddActivityOption) => {
    setTimeout(() => setAddModal(option), 100);
  };

  const closeAddModal = () => setAddModal(null);

  // API: create the item, then use the id it returns.
  const addItem = (
    item: Omit<PrepClassItem, 'id'>,
    message = `${ITEM_UI[item.type].label} added`,
  ) => {
    dispatch(
      addPrepItem({
        lectureKey,
        item: { ...item, id: `local-${Date.now()}` },
      }),
    );
    showToast(message);
  };

  /** Edit or View in the row menu. */
  const openItem = () => {
    closeItemMenu();
    if (menuItem?.type === 'document') setViewingItem(menuItem);
    if (menuItem?.type === 'notebook') setEditingNotebook(menuItem);
    if (menuItem?.type === 'quiz') {
      navigation.navigate('quiz-view', { quizId: menuItem.id, lectureKey });
    }
  };

  const openDeleteModal = () => {
    setDeletingItem(menuItem);
    closeItemMenu();
  };

  // API: delete the item by id.
  const confirmDelete = () => {
    if (deletingItem) {
      dispatch(deletePrepItem({ lectureKey, id: deletingItem.id }));
      showToast(`${ITEM_UI[deletingItem.type].label} deleted`);
    }
    setDeletingItem(null);
  };

  const onCreateQuiz = (settings: NewQuizSettings) => {
    const quizTitle = (n: number) => (n === 1 ? 'Quiz' : `Quiz ${n}`);
    let quizNumber = items.filter((item) => item.type === 'quiz').length + 1;
    // Deleting a quiz leaves a gap, so skip any number still in use.
    while (items.some((item) => item.title === quizTitle(quizNumber))) {
      quizNumber += 1;
    }
    addItem({
      type: 'quiz',
      title: quizTitle(quizNumber),
      meta: getQuizMeta({ ...settings, minutes: settings.timeMin }),
      minutes: settings.timeMin,
    });
  };

  const closeNotebookModal = () => {
    closeAddModal();
    setEditingNotebook(null);
  };

  // API: when editing, save the changes by id.
  const onSubmitNotebook = ({ title, instruction }: NewNotebookCheckSettings) => {
    if (!editingNotebook) {
      addItem({ type: 'notebook', title, meta: instruction });
      return;
    }
    dispatch(
      updatePrepItem({
        lectureKey,
        id: editingNotebook.id,
        changes: { title, meta: instruction },
      }),
    );
    showToast('Notebook Check updated');
  };

  // API: upload the PDF at file.uri before adding it. The viewer reads files on
  // the tablet, so download the PDF first once `url` is a web link.
  const onPickUploadedPdf = (file: PickedPdf) => {
    addItem(
      {
        type: 'document',
        title: file.name,
        meta: 'Uploaded · PDF',
        url: file.uri,
      },
      'PDF added',
    );
  };

  // API: request the document and wait until it's ready, instead of the timer.
  const onGenerateDocument = (settings: GenerateDocumentSettings) => {
    const label = DOCUMENT_KIND_LABELS[settings.kind];
    showToast('Creating document…', 4000);
    setTimeout(() => {
      addItem(
        {
          type: 'document',
          title: `${label}.pdf`,
          meta: `Generated · ${label} · 1 page`,
        },
        `${label} added`,
      );
    }, 4000);
  };

  return (
    <View ref={panelRef} collapsable={false} style={styles.panel}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>The class</Text>
        <Text style={styles.headerMeta}>
          <Text style={styles.metaBold}>{durationMin} min</Text>
          {` · Teaching ${teachingMin}${quizMin > 0 ? ` · Quiz ${quizMin}` : ''}`}
        </Text>
      </View>

      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {items.map((item) => {
          const { icon, tone, height } = ITEM_UI[item.type];
          return (
            <View
              key={item.id}
              style={[
                styles.card,
                { height },
                menuItemId === item.id && styles.cardSelected,
              ]}
            >
              <View
                style={[
                  styles.iconBox,
                  tone === 'dark' && styles.iconBoxDark,
                  tone === 'outline' && styles.iconBoxOutline,
                ]}
              >
                <SvgLoader
                  svgFilePath={icon}
                  width={20}
                  height={20}
                  color={tone === 'dark' ? '#FFFFFF' : '#4A4844'}
                />
              </View>

              <View style={styles.rowTextCol}>
                <Text style={styles.rowTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.rowMeta} numberOfLines={1}>
                  {item.meta}
                </Text>
                {item.hint ? (
                  <View style={styles.rowHintBox}>
                    <SvgLoader
                      svgFilePath="notificationIconSparkle"
                      width={12}
                      height={12}
                      color="#21C17C"
                    />
                    <Text style={styles.rowHint}>{item.hint}</Text>
                  </View>
                ) : null}
              </View>

              <View
                ref={(node) => setAnchorRef(item.id, node)}
                style={styles.menuWrap}
                collapsable={false}
              >
                <Pressable
                  style={styles.menuButton}
                  hitSlop={8}
                  onPress={() =>
                    openItemMenu(item.id, ROW_MENU_WIDTH, {
                      menuHeight: ROW_MENU_HEIGHT,
                      whiteBox: panelRef.current,
                    })
                  }
                >
                  <SvgLoader
                    svgFilePath="dottedMenu"
                    width={20}
                    height={20}
                    color="#1F1E1C"
                  />
                </Pressable>
              </View>
            </View>
          );
        })}
      </ScrollView>
      <Pressable ref={addRowRef} style={styles.dashedBox} onPress={openAddPopup}>
        <SvgLoader svgFilePath="plus" width={16} height={16} color="#4A4844" />
        <Text style={styles.addTitle}>Add</Text>
        <Text style={styles.addHint}>quiz · Notebook Check · document</Text>
      </Pressable>

      <RowActionsMenu
        visible={menuOpen}
        position={menuPos}
        primaryAction={isDocument ? 'view' : 'edit'}
        canUsePrimary={isDocument ? !!menuItem.url : !isLesson}
        canDelete={!isLesson}
        onClose={closeItemMenu}
        onPrimary={openItem}
        onDelete={openDeleteModal}
      />

      {viewingItem?.url ? (
        <PdfViewerModal
          title={viewingItem.title}
          uri={viewingItem.url}
          onClose={() => setViewingItem(null)}
        />
      ) : null}

      <DeleteLectureModal
        visible={deletingItem != null}
        lectureTitle={deletingItem?.title ?? ''}
        subtitle={
          deletingItem ? `${ITEM_UI[deletingItem.type].label} · ${topic}` : ''
        }
        message="It’s removed from this class. This can’t be undone."
        onClose={() => setDeletingItem(null)}
        onConfirm={confirmDelete}
      />

      <AddActivityPopup
        show={addAnchor != null}
        anchor={addAnchor}
        onClose={() => setAddAnchor(null)}
        onSelect={onSelectActivity}
      />

      <AddQuizModal
        show={addModal === 'quiz'}
        subtitle={topic}
        onCancel={closeAddModal}
        onCreate={onCreateQuiz}
      />

      <AddNotebookCheckModal
        show={addModal === 'notebook' || editingNotebook != null}
        subtitle={topic}
        editing={
          editingNotebook && {
            title: editingNotebook.title,
            instruction: editingNotebook.meta,
          }
        }
        onCancel={closeNotebookModal}
        onSubmit={onSubmitNotebook}
      />

      <AddDocumentModal
        show={addModal === 'document'}
        subtitle={topic}
        hint="Documents already made for this class are in The class list."
        contextText={
          lectureNumber != null
            ? `From lecture ${lectureNumber} · ${topic}`
            : `From ${topic}`
        }
        onCancel={closeAddModal}
        onUpload={() => setShowUploadPanel(true)}
        onGenerate={onGenerateDocument}
      />

      <UploadPdfPanel
        visible={showUploadPanel}
        onClose={() => setShowUploadPanel(false)}
        onSelect={onPickUploadedPdf}
      />

      <Toast message={toastMessage} width={440} />
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    flex: 676,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    paddingTop: 28,
    gap: 6,
  },
  header: {
    height: 32,
    marginBottom: 10,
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
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  metaBold: {
    fontFamily: 'Inter_700Bold',
  },
  list: {
    flexGrow: 0,
    maxHeight: 378,
  },
  listContent: {
    gap: 6,
  },
  card: {
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderRadius: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cardSelected: {
    backgroundColor: '#F6F5F1',
  },
  dashedBox: {
    height: 48,
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderStyle: 'dashed',
    borderRadius: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addTitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4A4844',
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
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxDark: {
    backgroundColor: '#1F1E1C',
  },
  iconBoxOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  menuWrap: {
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
  rowTextCol: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  rowTitle: {
    height: 24,
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  rowMeta: {
    height: 20,
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  rowHintBox: {
    marginTop: 4,
    minHeight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rowHint: {
    flex: 1,
    minWidth: 0,
    fontSize: 12,
    lineHeight: 16,
    color: '#085041',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});

export default TheClass;
