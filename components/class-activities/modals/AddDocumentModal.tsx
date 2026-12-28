import { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Keyboard } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { SvgXml } from 'react-native-svg';
import { useKeyboardDownNudge } from '@/components/staffroom/Modals/hooks/useKeyboardDownNudge';
import ModalShell from '@/components/class-activities/ui/ModalShell';
import ModalHeader from '@/components/class-activities/ui/ModalHeader';
import ModalFooter from '@/components/class-activities/ui/ModalFooter';
import NoteWithMicField from '@/components/class-activities/ui/NoteWithMicField';
import {
  OutlineButton,
  PrimaryButton,
} from '@/components/class-activities/ui/ModalButtons';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

export type DocumentKind = 'formula' | 'worked' | 'practice' | 'summary';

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
  hint?: string;
  /** What the generated document is based on. */
  contextText?: string;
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

const AddDocumentModal = ({
  show,
  subtitle = 'Live class · Splitting · signs',
  hint = 'Documents already made for this class are in The class list, each with its own Send.',
  contextText = 'From lecture 5 · Splitting · signs, and today’s quiz results',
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
    <ModalShell
      visible={show}
      onClose={close}
      width={640}
      height={step === 'generate' ? 560 : 440}
      boxStyle={keyboardStyle}
    >
      {step === 'choose' ? (
        <>
          <View style={styles.content}>
            <ModalHeader
              title="Add a document"
              subtitle={subtitle}
              onClose={close}
              closeColor={modalTokens.closeMuted}
              closeSize={14}
              style={styles.header}
            />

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
                  <Text style={styles.chooseDesc}>Any PDF on this tablet</Text>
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
                    color={modalTokens.sparkle}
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

            <Text style={styles.hint}>{hint}</Text>
          </View>

          <ModalFooter>
            <OutlineButton label="Cancel" onPress={close} />
          </ModalFooter>
        </>
      ) : (
        <>
          <Pressable style={styles.content} onPress={dismissKeyboard}>
            <ModalHeader
              title="Generate a document"
              subtitle={subtitle}
              onClose={close}
              closeColor={modalTokens.closeMuted}
              closeSize={14}
              style={styles.header}
            />

            <Text style={styles.fieldLabel}>What should SuperSlate make?</Text>
            <View style={styles.kindGrid}>
              {DOC_KINDS.map((item) => {
                const selected = item.id === kind;
                return (
                  <Pressable
                    key={item.id}
                    style={[styles.kindCard, selected && styles.kindCardSelected]}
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
            <NoteWithMicField
              value={note}
              onChangeText={setNote}
              placeholder="e.g. Focus on signs, keep questions easy"
              focused={noteFocused}
              onFocus={() => setNoteFocused(true)}
              onBlur={() => setNoteFocused(false)}
              showMic={false}
            />

            <View style={styles.contextRow}>
              <SvgLoader
                svgFilePath="generateIcon"
                width={12}
                height={12}
                color={modalTokens.green}
              />
              <Text style={styles.contextText}>{contextText}</Text>
            </View>
          </Pressable>

          <ModalFooter>
            <OutlineButton
              label="Back"
              onPress={() => {
                dismissKeyboard();
                setStep('choose');
              }}
            />
            <PrimaryButton
              label="Generate"
              onPress={() => {
                onGenerate?.({ kind, note: note.trim() });
                close();
              }}
              icon={
                <SvgLoader
                  svgFilePath="generateIcon"
                  width={12}
                  height={12}
                  color={modalTokens.sparkle}
                />
              }
            />
          </ModalFooter>
        </>
      )}
    </ModalShell>
  );
};

export default AddDocumentModal;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: 24,
    paddingBottom: 0,
  },
  header: {
    marginBottom: 20,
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
    backgroundColor: modalTokens.white,
    borderWidth: 1,
    borderColor: modalTokens.divider,
  },
  chooseCardDark: {
    backgroundColor: modalTokens.ink,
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
    color: modalTokens.ink,
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 2,
  },
  chooseTitleDark: {
    color: modalTokens.white,
  },
  chooseDesc: {
    fontSize: 14,
    lineHeight: 20,
    color: modalTokens.muted,
    fontFamily: 'Inter_400Regular',
  },
  chooseDescDark: {
    color: '#B5B2AA',
  },
  hint: {
    marginTop: 20,
    fontSize: 12,
    lineHeight: 16,
    color: modalTokens.muted,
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
    borderColor: modalTokens.divider,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  kindCardSelected: {
    borderWidth: 2,
    borderColor: modalTokens.ink,
  },
  kindText: {
    flex: 1,
    gap: 2,
  },
  kindTitle: {
    fontSize: 14,
    lineHeight: 20,
    color: modalTokens.ink,
    fontFamily: 'Inter_600SemiBold',
  },
  kindDesc: {
    fontSize: 12,
    lineHeight: 16,
    color: modalTokens.muted,
    fontFamily: 'Inter_400Regular',
  },
  noteLabel: {
    marginTop: 16,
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
});
