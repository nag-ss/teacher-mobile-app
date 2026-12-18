import { useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import AddActivityPopup, {
  type AddActivityAnchor,
  type AddActivityOption,
} from '@/components/AddActivityPopup';
import AddQuizModal, {
  type NewQuizSettings,
} from '@/components/PrepClass/AddQuizModal';
import AddNotebookCheckModal, {
  type NewNotebookCheckSettings,
} from '@/components/PrepClass/AddNotebookCheckModal';
import AddDocumentModal, {
  DOCUMENT_KIND_LABELS,
  type GenerateDocumentSettings,
} from '@/components/PrepClass/AddDocumentModal';
import UploadPdfPanel from '@/components/PrepClass/UploadPdfPanel';
import DocumentCheckModal from '@/components/live-monitoring/DocumentCheckModal';
import Toast from '@/components/Toast/Toast';
import { useToastMessage } from '@/components/Toast/useToastMessage';
import {
  LIVE_ATTENDANCE,
  LIVE_CLASS_ADD_ROW,
  LIVE_CLASS_HEADER,
  LIVE_CLASS_ROWS,
  LIVE_QUIZ,
  LIVE_NOTEBOOK,
  liveAttendanceFill,
  liveNotebookFill,
  liveQuizFill,
  type LiveClassRowDemo,
} from '@/demoData/liveMonitoringDemoData';

type LiveClassBoxProps = {
  selectedTitle: string | null;
  onSelect: (title: string) => void;
  attendanceSent: boolean;
  onAttendanceSent: () => void;
  onOpenAttendance: () => void;
  quizSent: boolean;
  onQuizSent: () => void;
  notebookSent: boolean;
  notebookFinished: boolean;
  onNotebookSent: () => void;
  quizOver: boolean;
};

const ResultsButton = ({ label }: { label: string }) => (
  <Pressable style={styles.resultsButton}>
    <SvgLoader svgFilePath="rightChevron" width={16} height={16} color="#1F1E1C" />
    <Text style={styles.countText}>{label}</Text>
  </Pressable>
);

const StatusPill = ({
  label,
  wide,
  onPress,
}: {
  label: string;
  wide?: boolean;
  onPress?: () => void;
}) => (
  <Pressable onPress={onPress} style={[styles.openButton, wide ? styles.checkingButton : styles.openButtonFixed]}>
    <View style={styles.openDot} />
    <Text style={styles.openButtonText}>{label}</Text>
  </Pressable>
);

const LiveClassBox = ({
  selectedTitle,
  onSelect,
  attendanceSent,
  onAttendanceSent,
  onOpenAttendance,
  quizSent,
  onQuizSent,
  notebookSent,
  notebookFinished,
  onNotebookSent,
  quizOver,
}: LiveClassBoxProps) => {
  const addRowRef = useRef<View>(null);
  const [rows, setRows] = useState<LiveClassRowDemo[]>(LIVE_CLASS_ROWS);
  const [addAnchor, setAddAnchor] = useState<AddActivityAnchor | null>(null);
  const [showAddQuizModal, setShowAddQuizModal] = useState(false);
  const [showNotebookModal, setShowNotebookModal] = useState(false);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [showUploadPanel, setShowUploadPanel] = useState(false);
  const [checkDoc, setCheckDoc] = useState<LiveClassRowDemo | null>(null);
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

  const onCreateQuiz = (settings: NewQuizSettings) => {
    const quizCount = rows.filter((row) => row.icon === 'questionMark').length;
    const title = `Quiz ${quizCount + 1}`;
    setRows((prev) => [
      ...prev,
      {
        title,
        meta: `${settings.objective} objective, ${settings.subjective} subjective · ${settings.difficulty} · ${settings.timeMin} min · ${settings.totalMarks} marks`,
        icon: 'questionMark',
        tone: 'dark',
        action: 'send',
      },
    ]);
    showToast(`${title} sent to 46 students.`);
  };

  const onCreateNotebook = (settings: NewNotebookCheckSettings) => {
    const title = settings.title || 'Notebook Check';
    setRows((prev) => [
      ...prev,
      {
        title,
        meta: settings.instruction
          ? `Notebook Check · ${settings.instruction}`
          : 'Notebook Check',
        icon: 'notebook',
        action: 'send',
      },
    ]);
    showToast('Notebook Check added. Send it when you’re ready.');
  };

  const onPickUploadedPdf = (fileName: string) => {
    setRows((prev) => [
      ...prev,
      {
        title: fileName,
        meta: 'Uploaded · PDF · 1 page',
        icon: 'sheet',
        tone: 'outline',
        action: 'send',
        showCheck: true,
      },
    ]);
    showToast('Document uploaded. Send it when you’re ready.');
  };

  const onGenerateDocument = (settings: GenerateDocumentSettings) => {
    const label = DOCUMENT_KIND_LABELS[settings.kind];
    showToast('SuperSlate is writing it. Keep teaching.', 4000);
    setTimeout(() => {
      setRows((prev) => [
        ...prev,
        {
          title: `${label}.pdf`,
          meta: `Generated · ${label} · 1 page`,
          icon: 'sheet',
          tone: 'outline',
          action: 'send',
          showCheck: true,
        },
      ]);
      showToast(`${label} is ready. Check it, or send it as it is.`);
    }, 4000);
  };

  return (
    <View style={styles.panel}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{LIVE_CLASS_HEADER.title}</Text>
        <Text style={styles.headerMeta}>{LIVE_CLASS_HEADER.meta}</Text>
      </View>

      {rows.map((row, index) => {
        const tone = row.tone ?? 'light';
        const selected = selectedTitle === row.title;
        const attendanceSentRow = row.title === LIVE_ATTENDANCE.title && attendanceSent;
        const attendanceOpen = attendanceSentRow && selected;
        const quizRow = row.title === LIVE_QUIZ.title;
        const quizLive = quizRow && quizSent && !quizOver;
        const quizEndedRow = quizRow && quizOver;
        const notebookRow = row.title === LIVE_NOTEBOOK.title && notebookSent;
        const notebookDone = notebookRow && notebookFinished;
        const notebookChecking = notebookRow && !notebookFinished;
        return (
          <Pressable
            key={`${row.title}-${index}`}
            onPress={() => onSelect(row.title)}
            style={[styles.card, selected && styles.cardSelected]}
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
              {attendanceOpen ? (
                <View style={styles.presentRow}>
                  <Text style={styles.rowMeta}>{LIVE_ATTENDANCE.openMeta}</Text>
                  <View style={styles.track}>
                    <View style={[styles.fill, { width: liveAttendanceFill }]} />
                  </View>
                </View>
              ) : quizEndedRow ? (
                <Text style={styles.rowMeta}>{LIVE_QUIZ.endedMeta}</Text>
              ) : quizLive ? (
                <>
                  <Text style={styles.rowMeta}>{LIVE_QUIZ.meta}</Text>
                  <View style={styles.presentRow}>
                    <Text style={styles.headerMeta}>{LIVE_QUIZ.doneLabel}</Text>
                    <View style={[styles.track, styles.quizTrack]}>
                      <View style={[styles.fill, { width: liveQuizFill }]} />
                    </View>
                    <Text style={styles.headerMeta}>{LIVE_QUIZ.timeLeft}</Text>
                  </View>
                </>
              ) : notebookDone ? (
                <Text style={styles.rowMeta}>{LIVE_NOTEBOOK.doneMeta}</Text>
              ) : notebookChecking ? (
                <>
                  <Text style={styles.rowMeta}>{LIVE_NOTEBOOK.kind}</Text>
                  <View style={styles.presentRow}>
                    <Text style={styles.headerMeta}>{LIVE_NOTEBOOK.submittedLabel}</Text>
                    <View style={[styles.track, styles.quizTrack]}>
                      <View style={[styles.fill, { width: liveNotebookFill }]} />
                    </View>
                    <Text style={styles.headerMeta}>{LIVE_NOTEBOOK.closes}</Text>
                  </View>
                </>
              ) : attendanceSentRow ? (
                <Text style={styles.rowMeta}>{LIVE_ATTENDANCE.countedMeta}</Text>
              ) : (
                <Text style={styles.rowMeta}>{row.meta}</Text>
              )}
            </View>

            {row.action === 'sections' ? (
              <View style={styles.sections}>
                <Text style={styles.rowMeta}>{row.trailing}</Text>
                <SvgLoader
                  svgFilePath="rightChevron"
                  width={16}
                  height={16}
                  color="#6F6C66"
                />
              </View>
            ) : attendanceOpen ? (
              <StatusPill label={LIVE_ATTENDANCE.openLabel} onPress={onOpenAttendance} />
            ) : quizEndedRow ? (
              <ResultsButton label={LIVE_QUIZ.resultsLabel} />
            ) : quizLive ? (
              <StatusPill label={LIVE_QUIZ.liveLabel} />
            ) : notebookDone ? (
              <ResultsButton label={LIVE_NOTEBOOK.resultsLabel} />
            ) : notebookChecking ? (
              <StatusPill label={LIVE_NOTEBOOK.statusLabel} wide />
            ) : attendanceSentRow ? (
              <Text style={styles.countText}>{LIVE_ATTENDANCE.countedLabel}</Text>
            ) : row.showCheck ? (
              <View style={styles.docActions}>
                <Pressable
                  style={[styles.rowButton, styles.checkButton]}
                  onPress={() => setCheckDoc(row)}
                >
                  <Text style={styles.countText}>Check</Text>
                </Pressable>
                <Pressable
                  style={styles.rowButton}
                  onPress={() =>
                    showToast(`${row.title} sent to 46 students.`)
                  }
                >
                  <Text style={styles.rowButtonText}>{LIVE_CLASS_HEADER.send}</Text>
                </Pressable>
              </View>
            ) : (
              <Pressable
                style={styles.rowButton}
                onPress={() => {
                  if (row.title === LIVE_ATTENDANCE.title) onAttendanceSent();
                  if (row.title === LIVE_QUIZ.title) onQuizSent();
                  if (row.title === LIVE_NOTEBOOK.title) onNotebookSent();
                }}
              >
                <Text style={styles.rowButtonText}>{LIVE_CLASS_HEADER.send}</Text>
              </Pressable>
            )}
          </Pressable>
        );
      })}

      <Pressable ref={addRowRef} style={styles.dashedBox} onPress={openAddPopup}>
        <SvgLoader svgFilePath="plus" width={16} height={16} color="#4A4844" />
        <Text style={styles.addTitle}>{LIVE_CLASS_ADD_ROW.title}</Text>
        <Text style={styles.headerMeta}>{LIVE_CLASS_ADD_ROW.hint}</Text>
      </Pressable>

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
        onCancel={() => setShowNotebookModal(false)}
        onCreate={onCreateNotebook}
      />

      <AddDocumentModal
        show={showDocumentModal}
        onCancel={() => setShowDocumentModal(false)}
        onUpload={() => setShowUploadPanel(true)}
        onGenerate={onGenerateDocument}
      />

      <UploadPdfPanel
        visible={showUploadPanel}
        onClose={() => setShowUploadPanel(false)}
        onSelect={onPickUploadedPdf}
      />

      <DocumentCheckModal
        visible={checkDoc != null}
        title={checkDoc?.title ?? ''}
        meta={`${checkDoc?.meta ?? ''} · not sent`}
        showRegenerate={!!checkDoc?.meta.startsWith('Generated')}
        onClose={() => setCheckDoc(null)}
        onRegenerate={() => {
          const label =
            checkDoc?.title.replace(/\.pdf$/i, '') ?? 'Document';
          setCheckDoc(null);
          showToast('SuperSlate is rewriting it. Keep teaching.', 4000);
          setTimeout(() => {
            showToast(`New ${label} is ready to send.`);
          }, 4000);
        }}
        onSend={() => {
          if (checkDoc) showToast(`${checkDoc.title} sent to 46 students.`);
          setCheckDoc(null);
        }}
      />

      <Toast message={toastMessage} />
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
  card: {
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cardSelected: {
    backgroundColor: '#F6F5F1',
    borderWidth: 2,
    borderColor: '#1F1E1C',
  },
  dashedBox: {
    height: 48,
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
  presentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  track: {
    width: 120,
    height: 6,
    borderRadius: 4,
    backgroundColor: '#E6E4DE',
  },
  quizTrack: {
    width: 96,
  },
  fill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: '#1F1E1C',
  },
  openButton: {
    height: 28,
    borderRadius: 14,
    backgroundColor: '#1F1E1C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  openButtonFixed: {
    width: 64,
  },
  checkingButton: {
    paddingHorizontal: 12,
  },
  openButtonText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  openDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
  },
  docActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  rowButton: {
    width: 88,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#1F1E1C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultsButton: {
    width: 109,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D9D7D0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  countText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  rowButtonText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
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
  sections: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 0,
    gap: 4,
  },
  rowMeta: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});

export default LiveClassBox;
