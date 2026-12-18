import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Platform,
} from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MathJaxSvg } from 'react-native-mathjax-html-to-svg';
import SvgLoader from '@/utils/SvgLoader';
import SkiaWriteCanvas, {
  SkiaWriteCanvasRef,
} from '@/components/PrepClass/write/SkiaWriteCanvas';
import DiscardWrittenModal from '@/components/PrepClass/quiz/modals/DiscardWrittenModal';
import { QUIZ_EDIT_QUESTION_CONTEXT } from '@/demoData/quizViewDemoData';

const eraserIcon = require('@/assets/beta_images/eraser.png');

type EditQuestionModalProps = {
  show: boolean;
  question: string;
  questionNumber?: number;
  typeLabel?: string;
  onCancel?: () => void;
  onSave?: (question: string) => void;
};

type Mode = 'write' | 'type';
type WriteTool = 'pen' | 'eraser';

const plainToMathjax = (text: string) => {
  const t = text.trim();
  if (!t || /\\\(/.test(t)) return t;
  return t.replace(
    /(?<!\\)(?<![A-Za-z0-9])([A-Za-z0-9(][A-Za-z0-9()]*\^(?:\{[^}]+\}|[A-Za-z0-9]+)(?:\s*[+\-*/=]\s*[A-Za-z0-9()]+(?:\^(?:\{[^}]+\}|[A-Za-z0-9]+))?)*)/g,
    '\\($1\\)',
  );
};

const MathText = ({ content }: { content: string }) => (
  <View style={styles.mathInline}>
    {content.split(/(\\\([\s\S]+?\\\))/g).filter(Boolean).map((part, i) => {
      if (part.startsWith('\\(') && part.endsWith('\\)')) {
        return (
          <MathJaxSvg key={i} fontCache={true} fontSize={16} color="#1F1E1C">
            {part}
          </MathJaxSvg>
        );
      }
      return part.split(/(\s+)/).map((chunk, j) =>
        chunk ? (
          <Text key={`${i}-${j}`} style={styles.mathPlain}>
            {chunk}
          </Text>
        ) : null,
      );
    })}
  </View>
);

const EditQuestionModal = ({
  show,
  question,
  questionNumber = 1,
  typeLabel = 'Objective',
  onCancel,
  onSave,
}: EditQuestionModalProps) => {
  const [mode, setMode] = useState<Mode>('write');
  const [draft, setDraft] = useState('');
  const [writeTool, setWriteTool] = useState<WriteTool>('pen');
  const [hasInk, setHasInk] = useState(false);
  const [canUndo, setCanUndo] = useState(false);
  const [showDiscard, setShowDiscard] = useState(false);
  const canvasRef = useRef<SkiaWriteCanvasRef>(null);

  const hasChanges = hasInk || draft.trim() !== '';

  useEffect(() => {
    if (!show) return;
    setMode('write');
    setDraft('');
    setWriteTool('pen');
    setHasInk(false);
    setCanUndo(false);
    setShowDiscard(false);
    requestAnimationFrame(() => canvasRef.current?.clearAll());
  }, [show, question]);

  const closeWithoutSaving = () => {
    setShowDiscard(false);
    canvasRef.current?.clearAll();
    onCancel?.();
  };

  const requestClose = () => {
    if (hasChanges) {
      setShowDiscard(true);
      return;
    }
    closeWithoutSaving();
  };

  const saveAndClose = () => {
    if (mode === 'type') {
      const next = plainToMathjax(draft);
      if (next) onSave?.(next);
    }
    setShowDiscard(false);
    canvasRef.current?.clearAll();
    onCancel?.();
  };

  const clearPad = () => {
    if (mode === 'type') {
      setDraft('');
      return;
    }
    canvasRef.current?.clearAll();
  };

  return (
    <Modal
      visible={show}
      transparent
      animationType="fade"
      onRequestClose={requestClose}
    >
      <GestureHandlerRootView style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={requestClose} />
        <View style={styles.box}>
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={styles.headerText}>
                <Text style={styles.title}>Edit the question</Text>
                <Text style={styles.subtitle} numberOfLines={1}>
                  Question {questionNumber} · {typeLabel} ·{' '}
                  {QUIZ_EDIT_QUESTION_CONTEXT.topicLabel} ·{' '}
                  {QUIZ_EDIT_QUESTION_CONTEXT.lectureLabel}
                </Text>
              </View>
              <Pressable style={styles.close} onPress={requestClose} hitSlop={8}>
                <SvgLoader
                  svgFilePath="timelinePopupClose"
                  width={14}
                  height={14}
                  color="#8A8880"
                />
              </Pressable>
            </View>

            <View style={styles.preview}>
              <Text style={styles.previewTag}>Q{questionNumber}</Text>
              <MathText content={question} />
            </View>

            <View style={styles.toolbar}>
              <View style={styles.modeToggle}>
                <Pressable
                  style={[styles.modeBtn, mode === 'write' && styles.modeBtnOn]}
                  onPress={() => setMode('write')}
                >
                  <Text
                    style={[
                      styles.modeText,
                      mode === 'write' && styles.modeTextOn,
                    ]}
                  >
                    Write
                  </Text>
                </Pressable>
                <Pressable
                  style={[styles.modeBtn, mode === 'type' && styles.modeBtnOn]}
                  onPress={() => setMode('type')}
                >
                  <Text
                    style={[
                      styles.modeText,
                      mode === 'type' && styles.modeTextOn,
                    ]}
                  >
                    Type
                  </Text>
                </Pressable>
              </View>

              <View style={styles.tools}>
                {mode === 'write' && (
                  <>
                    <Pressable
                      style={[
                        styles.toolBtn,
                        writeTool === 'pen' && styles.toolBtnOn,
                      ]}
                      onPress={() => setWriteTool('pen')}
                    >
                      <SvgLoader
                        svgFilePath="editPen"
                        width={16}
                        height={16}
                        color={writeTool === 'pen' ? '#FFFFFF' : '#1F1E1C'}
                      />
                    </Pressable>
                    <Pressable
                      style={[
                        styles.toolBtn,
                        writeTool === 'eraser' && styles.toolBtnOn,
                      ]}
                      onPress={() => setWriteTool('eraser')}
                    >
                      <Image
                        source={eraserIcon}
                        style={[
                          styles.eraserIcon,
                          {
                            tintColor:
                              writeTool === 'eraser' ? '#FFFFFF' : '#1F1E1C',
                          },
                        ]}
                      />
                    </Pressable>
                    <Pressable
                      style={styles.toolBtn}
                      disabled={!canUndo}
                      onPress={() => canvasRef.current?.undo()}
                    >
                      <SvgLoader
                        svgFilePath="loginLeftArrow"
                        width={14}
                        height={14}
                        color={canUndo ? '#1F1E1C' : '#B5B2AA'}
                      />
                    </Pressable>
                  </>
                )}
                <Pressable style={styles.clearBtn} onPress={clearPad}>
                  <Text style={styles.clearText}>Clear</Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.writePad}>
              <View
                style={[
                  styles.canvasLayer,
                  mode !== 'write' && styles.hiddenLayer,
                ]}
                pointerEvents={mode === 'write' ? 'auto' : 'none'}
              >
                <SkiaWriteCanvas
                  ref={canvasRef}
                  eraserEnabled={writeTool === 'eraser'}
                  onHasInkChange={setHasInk}
                  onCanUndoChange={setCanUndo}
                />
              </View>
              {mode === 'write' && !hasInk && (
                <View style={styles.placeholderWrap} pointerEvents="none">
                  <Text style={styles.placeholder}>
                    Write the new version here
                  </Text>
                </View>
              )}
              {mode === 'type' && !draft.trim() && (
                <View style={styles.placeholderWrap} pointerEvents="none">
                  <Text style={styles.placeholder}>
                    Type the new version here
                  </Text>
                </View>
              )}
              {mode === 'type' && (
                <TextInput
                  style={styles.typeInput}
                  value={draft}
                  onChangeText={setDraft}
                  multiline
                  textAlignVertical="top"
                />
              )}
            </View>
          </View>

          <View style={styles.footer}>
            <View style={styles.divider} />
            <View style={styles.footerActions}>
              <Pressable
                style={[styles.button, styles.buttonCancel]}
                onPress={requestClose}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[styles.button, styles.buttonSave]}
                onPress={saveAndClose}
              >
                <Text style={[styles.buttonText, styles.buttonSaveText]}>
                  Save
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </GestureHandlerRootView>

      <DiscardWrittenModal
        show={showDiscard}
        questionNumber={questionNumber}
        onKeepEditing={() => setShowDiscard(false)}
        onDiscard={closeWithoutSaving}
      />
    </Modal>
  );
};

export default EditQuestionModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    width: 1200,
    height: 700,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    padding: 24,
    paddingBottom: 0,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 16,
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  close: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    height: 28,
    fontSize: 20,
    lineHeight: 28,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  subtitle: {
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  preview: {
    height: 126,
    borderRadius: 16,
    backgroundColor: '#F6F5F1',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  previewTag: {
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  mathInline: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    width: '100%',
  },
  mathPlain: {
    fontSize: 16,
    color: '#1F1E1C',
    fontFamily: Platform.OS === 'ios' ? 'Times New Roman' : 'serif',
    includeFontPadding: false,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modeToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  modeBtn: {
    width: 67,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeBtnOn: {
    backgroundColor: '#1F1E1C',
    borderColor: '#1F1E1C',
  },
  modeText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  modeTextOn: {
    color: '#FFFFFF',
  },
  tools: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  toolBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolBtnOn: {
    backgroundColor: '#1F1E1C',
    borderColor: '#1F1E1C',
  },
  eraserIcon: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  clearBtn: {
    width: 70,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  writePad: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    backgroundColor: '#ECEAE4',
    overflow: 'hidden',
  },
  placeholderWrap: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    fontSize: 16,
    lineHeight: 24,
    color: '#B5B2AA',
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
  },
  canvasLayer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 2,
  },
  hiddenLayer: {
    opacity: 0,
  },
  typeInput: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 3,
    padding: 20,
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: Platform.OS === 'ios' ? 'Times New Roman' : 'serif',
    backgroundColor: 'transparent',
  },
  footer: {
    marginTop: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#E8E6E0',
  },
  footerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  button: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonCancel: {
    width: 82,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  buttonSave: {
    width: 67,
    backgroundColor: '#1F1E1C',
  },
  buttonText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  buttonSaveText: {
    color: '#FFFFFF',
  },
});
