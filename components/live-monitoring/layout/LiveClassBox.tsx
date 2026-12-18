import { useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SvgXml } from 'react-native-svg';
import SvgLoader from '@/utils/SvgLoader';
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
import DocumentCheckModal from '@/components/live-monitoring/modals/DocumentCheckModal';
import type {
  LiveActivityKind,
  LiveClassSelectInfo,
} from '@/components/live-monitoring/types';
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
  onSelect: (title: string, info: LiveClassSelectInfo) => void;
  onOpenAttendance: () => void;
  notebookFinished: boolean;
  quizOver: boolean;
};

const CHECK_XML = `
<svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="#6F6C66" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

const ResultsButton = ({ label }: { label: string }) => (
  <Pressable style={styles.resultsButton}>
    <SvgLoader svgFilePath="rightChevron" width={16} height={16} color="#1F1E1C" />
    <Text style={styles.countText}>{label}</Text>
  </Pressable>
);

const SentStatus = () => (
  <View style={styles.sentStatus}>
    <SvgXml xml={CHECK_XML} width={14} height={14} />
    <Text style={styles.headerMeta}>Sent 8:59 · 46 tablets</Text>
  </View>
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

const rowKind = (row: LiveClassRowDemo): LiveActivityKind => {
  if (row.title === LIVE_ATTENDANCE.title) return 'attendance';
  if (row.icon === 'questionMark') return 'quiz';
  if (row.icon === 'notebook') return 'notebook';
  return 'other';
};

const LiveClassBox = ({
  selectedTitle,
  onSelect,
  onOpenAttendance,
  notebookFinished,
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
        id: `quiz-${Date.now()}`,
        title,
        meta: `${settings.objective} objective, ${settings.subjective} subjective · ${settings.difficulty} · ${settings.timeMin} min · ${settings.totalMarks} marks`,
        icon: 'questionMark',
        tone: 'dark',
        action: 'send',
      },
    ]);
    showToast(`${title} added. Send it when you’re ready.`);
  };

  const onCreateNotebook = (settings: NewNotebookCheckSettings) => {
    const title = settings.title || 'Notebook Check';
    setRows((prev) => [
      ...prev,
      {
        id: `notebook-${Date.now()}`,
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
        id: `upload-${Date.now()}`,
        title: fileName,
        meta: 'Uploaded · 1 page',
        icon: 'sheet',
        tone: 'outline',
        action: 'send',
        showCheck: true,
      },
    ]);
    showToast('Document uploaded. Send it when you’re ready.');
  };

  const toastForSent = (row: LiveClassRowDemo) => {
    if (row.title === LIVE_ATTENDANCE.title) return LIVE_ATTENDANCE.sentToast;
    if (row.title === LIVE_QUIZ.title) return LIVE_QUIZ.sentToast;
    if (row.title === LIVE_NOTEBOOK.title) return LIVE_NOTEBOOK.sentToast;
    return `${row.title.replace(/\.pdf$/i, '')} sent to 46 students.`;
  };

  const markRowSent = (row: LiveClassRowDemo) => {
    setRows((prev) =>
      prev.map((item) =>
        (row.id ? item.id === row.id : item.title === row.title)
          ? { ...item, sent: true }
          : item,
      ),
    );
    showToast(toastForSent(row));
  };

  const sendRow = (row: LiveClassRowDemo) => {
    const kind = rowKind(row);
    markRowSent(row);
    if (kind !== 'other') {
      onSelect(row.title, { kind, sent: true });
    }
  };

  const selectInfoFor = (row: LiveClassRowDemo): LiveClassSelectInfo => ({
    kind: rowKind(row),
    sent: !!row.sent,
  });

  const activityBusy = rows.some((row) => {
    if (!row.sent) return false;
    const kind = rowKind(row);
    if (kind === 'quiz' && !quizOver) return true;
    if (kind === 'notebook' && !notebookFinished) return true;
    return false;
  });

  const onGenerateDocument = (settings: GenerateDocumentSettings) => {
    const label = DOCUMENT_KIND_LABELS[settings.kind];
    showToast('SuperSlate is writing it. Keep teaching.', 4000);
    setTimeout(() => {
      setRows((prev) => [
        ...prev,
        {
          id: `gen-${Date.now()}`,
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

      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {rows.map((row, index) => {
          const tone = row.tone ?? 'light';
          const selected = selectedTitle === row.title;
          const kind = rowKind(row);
          const sent = !!row.sent;
          const attendanceSentRow = kind === 'attendance' && sent;
          const attendanceOpen = attendanceSentRow && selected;
          const quizLive = kind === 'quiz' && sent && !quizOver;
          const quizEndedRow = kind === 'quiz' && sent && quizOver;
          const notebookDone = kind === 'notebook' && sent && notebookFinished;
          const notebookChecking = kind === 'notebook' && sent && !notebookFinished;
          const info = selectInfoFor(row);
          const sendLocked =
            activityBusy && (kind === 'quiz' || kind === 'notebook') && !sent;
          return (
            <View
              key={row.id ?? `${row.title}-${index}`}
              style={[styles.card, selected && styles.cardSelected]}
            >
              <Pressable
                style={styles.rowMain}
                onPress={() => onSelect(row.title, info)}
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
                      <Text style={styles.rowMeta}>
                        {row.title === LIVE_QUIZ.title ? LIVE_QUIZ.meta : row.meta}
                      </Text>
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
                      <Text style={styles.rowMeta}>
                        {row.title === LIVE_NOTEBOOK.title
                          ? LIVE_NOTEBOOK.kind
                          : row.meta}
                      </Text>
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
              </Pressable>

              {row.action === 'sections' ? (
                <Pressable
                  style={styles.sections}
                  onPress={() => onSelect(row.title, info)}
                >
                  <Text style={styles.rowMeta}>{row.trailing}</Text>
                  <SvgLoader
                    svgFilePath="rightChevron"
                    width={16}
                    height={16}
                    color="#6F6C66"
                  />
                </Pressable>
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
              ) : kind === 'other' && sent ? (
                <SentStatus />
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
                    onPress={() => sendRow(row)}
                  >
                    <Text style={styles.rowButtonText}>{LIVE_CLASS_HEADER.send}</Text>
                  </Pressable>
                </View>
              ) : (
                <Pressable
                  style={[
                    styles.rowButton,
                    sendLocked && styles.rowButtonDisabled,
                  ]}
                  disabled={sendLocked}
                  onPress={() => sendRow(row)}
                >
                  <Text
                    style={[
                      styles.rowButtonText,
                      sendLocked && styles.rowButtonTextDisabled,
                    ]}
                  >
                    {LIVE_CLASS_HEADER.send}
                  </Text>
                </Pressable>
              )}
            </View>
          );
        })}
      </ScrollView>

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
        meta={
          checkDoc?.meta.startsWith('Generated')
            ? 'Generated · 1 page · not sent'
            : 'Uploaded · 1 page · not sent'
        }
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
          if (checkDoc) sendRow(checkDoc);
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
  list: {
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
  rowMain: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
  sentStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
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
  rowButtonDisabled: {
    backgroundColor: '#F5F4F0',
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  rowButtonTextDisabled: {
    color: '#B5B2AA',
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
