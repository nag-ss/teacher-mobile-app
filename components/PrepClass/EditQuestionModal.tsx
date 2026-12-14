import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import { MathJaxSvg } from 'react-native-mathjax-html-to-svg';
import SvgLoader from '@/utils/SvgLoader';

type EditQuestionModalProps = {
  show: boolean;
  question: string;
  questionNumber?: number;
  typeLabel?: string;
  onCancel?: () => void;
  onSave?: (question: string) => void;
};

type Mode = 'write' | 'type';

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
  const [draft, setDraft] = useState(question);

  useEffect(() => {
    if (!show) return;
    setMode('write');
    setDraft(question);
  }, [show, question]);

  const saveAndClose = () => {
    const next = draft.trim();
    if (next) onSave?.(next);
    onCancel?.();
  };

  return (
    <Modal
      visible={show}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onCancel} />
        <View style={styles.box}>
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={styles.headerText}>
                <Text style={styles.title}>Edit the question</Text>
                <Text style={styles.subtitle}>
                  Question {questionNumber} · {typeLabel} · Factorisation ·
                  lecture 5
                </Text>
              </View>
              <Pressable style={styles.close} onPress={onCancel} hitSlop={8}>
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
                <Pressable style={[styles.toolBtn, styles.toolBtnOn]}>
                  <SvgLoader
                    svgFilePath="editPen"
                    width={16}
                    height={16}
                    color="#FFFFFF"
                  />
                </Pressable>
                <Pressable style={styles.toolBtn}>
                  <SvgLoader
                    svgFilePath="timelinePopupClose"
                    width={12}
                    height={12}
                    color="#1F1E1C"
                  />
                </Pressable>
                <Pressable style={styles.toolBtn}>
                  <SvgLoader
                    svgFilePath="loginLeftArrow"
                    width={14}
                    height={14}
                    color="#1F1E1C"
                  />
                </Pressable>
                <Pressable
                  style={styles.clearBtn}
                  onPress={() => setDraft('')}
                >
                  <Text style={styles.clearText}>Clear</Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.writePad}>
              <View style={styles.lines} pointerEvents="none">
                <View style={styles.lineRow} />
                <View style={styles.lineRow} />
                <View style={styles.lineRow} />
                <View style={[styles.lineRow, styles.lineRowLast]} />
              </View>
              {mode === 'type' ? (
                <TextInput
                  style={styles.typeInput}
                  value={draft}
                  onChangeText={setDraft}
                  multiline
                  textAlignVertical="top"
                  placeholder="Type the new version here"
                  placeholderTextColor="#B5B2AA"
                />
              ) : (
                <Text style={styles.placeholder}>
                  Write the new version here with
                </Text>
              )}
            </View>
          </View>

          <View style={styles.footer}>
            <Pressable
              style={[styles.button, styles.buttonCancel]}
              onPress={onCancel}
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
    fontFamily: 'Inter_400Regular',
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
    fontFamily: 'Inter_400Regular',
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  lines: {
    ...StyleSheet.absoluteFillObject,
  },
  lineRow: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#D9D7D0',
  },
  lineRowLast: {
    borderBottomWidth: 0,
  },
  placeholder: {
    fontSize: 16,
    lineHeight: 24,
    color: '#B5B2AA',
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
  },
  typeInput: {
    ...StyleSheet.absoluteFillObject,
    padding: 20,
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
  },
  footer: {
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
