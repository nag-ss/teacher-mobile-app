import React, { useRef, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import SvgLoader from '@/utils/SvgLoader';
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
import UploadPdfPanel from '@/components/class-activities/panels/UploadPdfPanel';
import Toast from '@/components/Toast/Toast';
import { useToastMessage } from '@/components/Toast/useToastMessage';
import {
  PREP_CLASS_ADD_ROW,
  PREP_CLASS_HEADER,
  PREP_CLASS_ROWS,
  type PrepClassRowIcon,
} from '@/demoData/prepClassDemoData';

const ROW_KIND: Record<PrepClassRowIcon, string> = {
  lesson: 'Lesson',
  questionMark: 'Quiz',
  notebook: 'Notebook Check',
  sheet: 'Document',
};

const TheClass = () => {
  const navigation = useNavigation<any>();
  const panelRef = useRef<View>(null);
  const addRowRef = useRef<View>(null);
  const [rows, setRows] = useState(PREP_CLASS_ROWS);
  const {
    activeKey: menuRowIndex,
    menuPos,
    isOpen: menuOpen,
    open: openRowMenu,
    close: closeRowMenu,
    setAnchorRef,
  } = useAnchorMenu<number>();
  const [deletingIndex, setDeletingIndex] = useState<number | null>(null);
  const deletingRow = deletingIndex != null ? rows[deletingIndex] : undefined;
  const [addAnchor, setAddAnchor] = useState<AddActivityAnchor | null>(null);
  const [showAddQuizModal, setShowAddQuizModal] = useState(false);
  const [showNotebookModal, setShowNotebookModal] = useState(false);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [showUploadPanel, setShowUploadPanel] = useState(false);
  const { toastMessage, showToast } = useToastMessage();

  const openAddPopup = () => {
    addRowRef.current?.measureInWindow((x, y, _width, height) => {
      setAddAnchor({ x, y, height });
    });
  };

  const onSelectActivity = (option: AddActivityOption) => {
    if (option === 'quiz') {
      setTimeout(() => setShowAddQuizModal(true), 100);
      return;
    }
    if (option === 'notebook') {
      setTimeout(() => setShowNotebookModal(true), 100);
      return;
    }
    if (option === 'document') {
      setTimeout(() => setShowDocumentModal(true), 100);
    }
  };

  // Only quizzes can be edited for now.
  const canEditRow =
    menuRowIndex != null && rows[menuRowIndex]?.icon === 'questionMark';

  const openQuizEditor = () => {
    closeRowMenu();
    navigation.navigate('quiz-view');
  };

  const openDeleteModal = () => {
    setDeletingIndex(menuRowIndex);
    closeRowMenu();
  };

  const confirmDeleteRow = () => {
    if (deletingRow) {
      setRows((prev) => prev.filter((_row, i) => i !== deletingIndex));
      showToast(`${deletingRow.title} deleted from the class.`);
    }
    setDeletingIndex(null);
  };

  const onCreateQuiz = (settings: NewQuizSettings) => {
    const quizTitle = (n: number) => (n === 1 ? 'Quiz' : `Quiz ${n}`);
    let quizNumber =
      rows.filter((row) => row.icon === 'questionMark').length + 1;
    // Deleting a quiz leaves a gap, so skip any number still in use.
    while (rows.some((row) => row.title === quizTitle(quizNumber))) {
      quizNumber += 1;
    }
    const title = quizTitle(quizNumber);
    setRows((prev) => [
      ...prev,
      {
        title,
        meta: `${settings.objective} objective, ${settings.subjective} subjective · ${settings.difficulty} · ${settings.timeMin} min`,
        icon: 'questionMark' as const,
        tone: 'dark' as const,
      },
    ]);
    showToast(`${title} added to the class.`);
  };

  const onCreateNotebook = (settings: NewNotebookCheckSettings) => {
    const title = settings.title || 'Notebook Check';
    setRows((prev) => [
      ...prev,
      {
        title,
        meta: settings.instruction || 'Notebook Check',
        icon: 'notebook' as const,
      },
    ]);
    showToast(`${title} added to the class.`);
  };

  const onPickUploadedPdf = (fileName: string) => {
    setRows((prev) => [
      ...prev,
      {
        title: fileName,
        meta: 'Uploaded · 1 page',
        icon: 'sheet' as const,
        tone: 'outline' as const,
        height: 74,
      },
    ]);
    showToast(`${fileName} added to the class.`);
  };

  const onGenerateDocument = (settings: GenerateDocumentSettings) => {
    const label = DOCUMENT_KIND_LABELS[settings.kind];
    showToast('SuperSlate is writing it. This takes a moment.', 4000);
    setTimeout(() => {
      setRows((prev) => [
        ...prev,
        {
          title: `${label}.pdf`,
          meta: `Generated · ${label} · 1 page`,
          icon: 'sheet' as const,
          tone: 'outline' as const,
          height: 74,
        },
      ]);
      showToast(`${label} is ready and added to the class.`);
    }, 4000);
  };

  return (
    <View ref={panelRef} collapsable={false} style={styles.panel}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{PREP_CLASS_HEADER.title}</Text>
        <Text style={styles.headerMeta}>
          <Text style={styles.metaBold}>{PREP_CLASS_HEADER.durationLabel}</Text>
          <Text style={styles.metaRegular}>
            {PREP_CLASS_HEADER.breakdownLabel}
          </Text>
        </Text>
      </View>

      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {rows.map((row, index) => {
          const tone = row.tone ?? 'light';
          return (
            <View
              key={`${row.title}-${index}`}
              style={[
                styles.card,
                { height: row.height ?? 90 },
                menuRowIndex === index && styles.cardSelected,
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
                  svgFilePath={row.icon}
                  width={20}
                  height={20}
                  color={tone === 'dark' ? '#FFFFFF' : '#4A4844'}
                />
              </View>

              <View style={styles.rowTextCol}>
                <Text style={styles.rowTitle}>{row.title}</Text>
                <Text style={styles.rowMeta} numberOfLines={1}>
                  {row.meta}
                </Text>
                {row.hint ? (
                  <View style={styles.rowHintBox}>
                    <SvgLoader
                      svgFilePath="notificationIconSparkle"
                      width={12}
                      height={12}
                      color="#21C17C"
                    />
                    <Text style={styles.rowHint}>{row.hint}</Text>
                  </View>
                ) : null}
              </View>

              <View
                ref={(node) => setAnchorRef(index, node)}
                style={styles.menuWrap}
                collapsable={false}
              >
                <Pressable
                  style={styles.menuButton}
                  hitSlop={8}
                  onPress={() =>
                    openRowMenu(index, ROW_MENU_WIDTH, {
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
        <Text style={styles.addTitle}>{PREP_CLASS_ADD_ROW.title}</Text>
        <Text style={styles.addHint}>{PREP_CLASS_ADD_ROW.hint}</Text>
      </Pressable>

      <RowActionsMenu
        visible={menuOpen}
        position={menuPos}
        canEdit={canEditRow}
        onClose={closeRowMenu}
        onEdit={openQuizEditor}
        onDelete={openDeleteModal}
      />

      <DeleteLectureModal
        visible={deletingRow != null}
        lectureTitle={deletingRow?.title ?? ''}
        subtitle={
          deletingRow ? `${ROW_KIND[deletingRow.icon]} · Splitting · signs` : ''
        }
        message="It’s removed from this class. This can’t be undone."
        onClose={() => setDeletingIndex(null)}
        onConfirm={confirmDeleteRow}
      />

      <AddActivityPopup
        show={addAnchor != null}
        anchor={addAnchor}
        onClose={() => setAddAnchor(null)}
        onSelect={onSelectActivity}
      />

      <AddQuizModal
        show={showAddQuizModal}
        onCancel={() => setShowAddQuizModal(false)}
        onCreate={onCreateQuiz}
      />

      <AddNotebookCheckModal
        show={showNotebookModal}
        subtitle="Splitting · signs"
        onCancel={() => setShowNotebookModal(false)}
        onCreate={onCreateNotebook}
      />

      <AddDocumentModal
        show={showDocumentModal}
        subtitle="Splitting · signs"
        onCancel={() => setShowDocumentModal(false)}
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
    includeFontPadding: false,
  },
  metaBold: {
    fontFamily: 'Inter_700Bold',
  },
  metaRegular: {
    fontFamily: 'Inter_400Regular',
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
