import { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  TextInput,
  Keyboard,
} from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { SvgXml } from 'react-native-svg';
import { useKeyboardDownNudge } from '@/components/staffroom/Modals/hooks/useKeyboardDownNudge';

export type DocumentKind =
  | 'formula'
  | 'worked'
  | 'practice'
  | 'summary';

export type GenerateDocumentSettings = {
  kind: DocumentKind;
  note: string;
};

export const DOCUMENT_KIND_LABELS: Record<DocumentKind, string> = {
  formula: 'Formula sheet',
  worked: 'Worked examples',
  practice: 'Practice sheet',
  summary: 'Summary notes',
};

type AddDocumentModalProps = {
  show: boolean;
  subtitle?: string;
  onCancel?: () => void;
  onUpload?: () => void;
  onGenerate?: (settings: GenerateDocumentSettings) => void;
};

type Step = 'choose' | 'generate';

const DOC_KINDS: { id: DocumentKind; desc: string }[] = [
  { id: 'formula', desc: 'Every formula for this topic' },
  { id: 'worked', desc: 'Step by step, easy to hard' },
  { id: 'practice', desc: 'Questions with answers' },
  { id: 'summary', desc: 'The topic on one page' },
];

const UPLOAD_ARROW_XML = `
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M8 12.5V3.5M8 3.5L4.5 7M8 3.5L11.5 7" stroke="#1F1E1C" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

const CHECK_XML = `
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="#1F1E1C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

const MIC_XML = `
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M8 1.5C6.9 1.5 6 2.4 6 3.5V8C6 9.1 6.9 10 8 10C9.1 10 10 9.1 10 8V3.5C10 2.4 9.1 1.5 8 1.5Z" stroke="#6F6C66" stroke-width="1.3"/>
  <path d="M4 7.5V8C4 10.2 5.8 12 8 12C10.2 12 12 10.2 12 8V7.5M8 12V14.5M6 14.5H10" stroke="#6F6C66" stroke-width="1.3" stroke-linecap="round"/>
</svg>
`;

const CloseButton = ({ onPress }: { onPress: () => void }) => (
  <Pressable style={styles.close} onPress={onPress} hitSlop={8}>
    <SvgLoader
      svgFilePath="timelinePopupClose"
      width={14}
      height={14}
      color="#8A8880"
    />
  </Pressable>
);

const AddDocumentModal = ({
  show,
  subtitle = 'Live class · Splitting · signs',
  onCancel,
  onUpload,
  onGenerate,
}: AddDocumentModalProps) => {
  const [step, setStep] = useState<Step>('choose');
  const [kind, setKind] = useState<DocumentKind>('practice');
  const [note, setNote] = useState('');
  const [noteFocused, setNoteFocused] = useState(false);
  const keyboardStyle = useKeyboardDownNudge(show && step === 'generate');

  useEffect(() => {
    if (!show) return;
    setStep('choose');
    setKind('practice');
    setNote('');
    setNoteFocused(false);
  }, [show]);

  const dismissKeyboard = () => Keyboard.dismiss();

  const close = () => {
    dismissKeyboard();
    onCancel?.();
  };

  return (
    <Modal
      visible={show}
      transparent
      animationType="fade"
      onRequestClose={close}
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={close} />
        <View
          style={[
            styles.box,
            step === 'generate' && styles.boxGenerate,
            keyboardStyle,
          ]}
        >
          {step === 'choose' ? (
            <>
              <View style={styles.content}>
                <View style={styles.header}>
                  <View style={styles.headerText}>
                    <Text style={styles.title}>Add a document</Text>
                    <Text style={styles.muted}>{subtitle}</Text>
                  </View>
                  <CloseButton onPress={close} />
                </View>

                <View style={styles.chooseCards}>
                  <Pressable
                    style={[styles.chooseCard, styles.chooseCardLight]}
                    onPress={() => {
                      onUpload?.();
                      close();
                    }}
                  >
                    <View style={[styles.iconBox, styles.iconBoxLight]}>
                      <SvgXml xml={UPLOAD_ARROW_XML} width={16} height={16} />
                    </View>
                    <View>
                      <Text style={styles.chooseTitle}>Upload a PDF</Text>
                      <Text style={styles.chooseDesc}>
                        Any PDF on this tablet
                      </Text>
                    </View>
                  </Pressable>

                  <Pressable
                    style={[styles.chooseCard, styles.chooseCardDark]}
                    onPress={() => setStep('generate')}
                  >
                    <View style={[styles.iconBox, styles.iconBoxDark]}>
                      <SvgLoader
                        svgFilePath="generateIcon"
                        width={12}
                        height={12}
                        color="#A7F3D0"
                      />
                    </View>
                    <View>
                      <Text style={[styles.chooseTitle, styles.chooseTitleDark]}>
                        Generate with SuperSlate
                      </Text>
                      <Text style={[styles.chooseDesc, styles.chooseDescDark]}>
                        Written from this lecture in about a minute
                      </Text>
                    </View>
                  </Pressable>
                </View>

                <Text style={styles.hint}>
                  Documents already made for this class are in The class list,
                  each with its own Send.
                </Text>
              </View>

              <View style={styles.divider} />
              <View style={styles.footer}>
                <Pressable style={styles.cancelBtn} onPress={close}>
                  <Text style={styles.outlineBtnText}>Cancel</Text>
                </Pressable>
              </View>
            </>
          ) : (
            <>
              <Pressable style={styles.content} onPress={dismissKeyboard}>
                <View style={styles.header}>
                  <View style={styles.headerText}>
                    <Text style={styles.title}>Generate a document</Text>
                    <Text style={styles.muted}>{subtitle}</Text>
                  </View>
                  <CloseButton onPress={close} />
                </View>

                <Text style={styles.fieldLabel}>
                  What should SuperSlate make?
                </Text>
                <View style={styles.kindGrid}>
                  {DOC_KINDS.map((item) => {
                    const selected = item.id === kind;
                    return (
                      <Pressable
                        key={item.id}
                        style={[
                          styles.kindCard,
                          selected && styles.kindCardSelected,
                        ]}
                        onPress={() => {
                          dismissKeyboard();
                          setKind(item.id);
                        }}
                      >
                        <View style={styles.kindText}>
                          <Text style={styles.kindTitle}>
                            {DOCUMENT_KIND_LABELS[item.id]}
                          </Text>
                          <Text style={styles.kindDesc}>{item.desc}</Text>
                        </View>
                        {selected ? (
                          <SvgXml xml={CHECK_XML} width={16} height={16} />
                        ) : null}
                      </Pressable>
                    );
                  })}
                </View>

                <Text style={[styles.fieldLabel, styles.noteLabel]}>
                  Anything to add? · optional
                </Text>
                <View
                  style={[
                    styles.noteBox,
                    noteFocused && styles.noteBoxFocused,
                  ]}
                >
                  <TextInput
                    style={styles.noteInput}
                    value={note}
                    onChangeText={setNote}
                    placeholder="e.g. Focus on signs, keep questions easy"
                    placeholderTextColor="#B5B2AA"
                    selectionColor="#1F1E1C"
                    onFocus={() => setNoteFocused(true)}
                    onBlur={() => setNoteFocused(false)}
                    blurOnSubmit
                    returnKeyType="done"
                    onSubmitEditing={dismissKeyboard}
                  />
                  <Pressable
                    style={styles.mic}
                    hitSlop={6}
                    onPress={dismissKeyboard}
                  >
                    <SvgXml xml={MIC_XML} width={16} height={16} />
                  </Pressable>
                </View>

                <View style={styles.contextRow}>
                  <SvgLoader
                    svgFilePath="generateIcon"
                    width={12}
                    height={12}
                    color="#21C17C"
                  />
                  <Text style={styles.contextText}>
                    From lecture 5 · Splitting · signs, and today’s quiz results
                  </Text>
                </View>
              </Pressable>

              <View style={styles.divider} />
              <View style={[styles.footer, styles.footerRow]}>
                <Pressable
                  style={styles.backBtn}
                  onPress={() => {
                    dismissKeyboard();
                    setStep('choose');
                  }}
                >
                  <Text style={styles.outlineBtnText}>Back</Text>
                </Pressable>
                <Pressable
                  style={styles.generateBtn}
                  onPress={() => {
                    onGenerate?.({ kind, note: note.trim() });
                    close();
                  }}
                >
                  <SvgLoader
                    svgFilePath="generateIcon"
                    width={12}
                    height={12}
                    color="#A7F3D0"
                  />
                  <Text style={styles.generateBtnText}>Generate</Text>
                </Pressable>
              </View>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
};

export default AddDocumentModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(26, 26, 26, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 640,
    height: 440,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
  },
  boxGenerate: {
    height: 560,
  },
  content: {
    flex: 1,
    padding: 24,
    paddingBottom: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 20,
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
    fontSize: 20,
    lineHeight: 28,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
  },
  muted: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
  },
  chooseCards: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  chooseCard: {
    width: 286,
    height: 200,
    borderRadius: 20,
    padding: 20,
    justifyContent: 'space-between',
  },
  chooseCardLight: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E6E0',
  },
  chooseCardDark: {
    backgroundColor: '#1F1E1C',
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxLight: {
    backgroundColor: '#F5F4F0',
  },
  iconBoxDark: {
    backgroundColor: '#2A2926',
  },
  chooseTitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 2,
  },
  chooseTitleDark: {
    color: '#FFFFFF',
  },
  chooseDesc: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
  },
  chooseDescDark: {
    color: '#B5B2AA',
  },
  hint: {
    marginTop: 20,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
  },
  fieldLabel: {
    fontSize: 12,
    lineHeight: 16,
    color: '#4A4844',
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 8,
  },
  kindGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  kindCard: {
    width: 288,
    height: 64,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8E6E0',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  kindCardSelected: {
    borderWidth: 2,
    borderColor: '#1F1E1C',
  },
  kindText: {
    flex: 1,
    gap: 2,
  },
  kindTitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  kindDesc: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
  },
  noteLabel: {
    marginTop: 16,
  },
  noteBox: {
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    paddingLeft: 16,
    paddingRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  noteBoxFocused: {
    borderWidth: 2,
    borderColor: '#1F1E1C',
  },
  noteInput: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    paddingVertical: 0,
  },
  mic: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contextRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  contextText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 16,
    color: '#085041',
    fontFamily: 'Inter_400Regular',
  },
  divider: {
    height: 1,
    backgroundColor: '#E8E6E0',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  footerRow: {
    gap: 8,
  },
  cancelBtn: {
    width: 81,
    height: 47,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtn: {
    width: 68,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineBtnText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  generateBtn: {
    width: 120,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#1F1E1C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  generateBtnText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
  },
});
