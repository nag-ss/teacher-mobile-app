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

const SUGGESTIONS = ['Easier', 'Harder', 'Shorter', 'More examples'] as const;

const MIC_XML = `
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M8 1.5C6.9 1.5 6 2.4 6 3.5V8C6 9.1 6.9 10 8 10C9.1 10 10 9.1 10 8V3.5C10 2.4 9.1 1.5 8 1.5Z" stroke="#6F6C66" stroke-width="1.3"/>
  <path d="M4 7.5V8C4 10.2 5.8 12 8 12C10.2 12 12 10.2 12 8V7.5M8 12V14.5M6 14.5H10" stroke="#6F6C66" stroke-width="1.3" stroke-linecap="round"/>
</svg>
`;

type DocumentRegenerateModalProps = {
  show: boolean;
  subtitle: string;
  onCancel?: () => void;
  onRegenerate?: (note: string) => void;
};

const DocumentRegenerateModal = ({
  show,
  subtitle,
  onCancel,
  onRegenerate,
}: DocumentRegenerateModalProps) => {
  const [note, setNote] = useState('');
  const [focused, setFocused] = useState(false);
  const keyboardStyle = useKeyboardDownNudge(show);

  useEffect(() => {
    if (!show) return;
    setNote('');
    setFocused(false);
  }, [show]);

  const close = () => {
    Keyboard.dismiss();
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
        <View style={[styles.box, keyboardStyle]}>
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={styles.headerText}>
                <Text style={styles.title}>What should change?</Text>
                <Text style={styles.muted}>{subtitle}</Text>
              </View>
              <Pressable style={styles.close} onPress={close} hitSlop={8}>
                <SvgLoader
                  svgFilePath="timelinePopupClose"
                  width={14}
                  height={14}
                  color="#8A8880"
                />
              </Pressable>
            </View>

            <View style={[styles.noteBox, focused && styles.noteBoxFocused]}>
              <TextInput
                style={styles.noteInput}
                value={note}
                onChangeText={setNote}
                placeholder="e.g. Fewer hard questions, add worked examples"
                placeholderTextColor="#B5B2AA"
                selectionColor="#1F1E1C"
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                blurOnSubmit
                returnKeyType="done"
                onSubmitEditing={() => Keyboard.dismiss()}
              />
              <Pressable
                style={styles.mic}
                hitSlop={6}
                onPress={() => Keyboard.dismiss()}
              >
                <SvgXml xml={MIC_XML} width={16} height={16} />
              </Pressable>
            </View>

            <View style={styles.chips}>
              {SUGGESTIONS.map((label) => (
                <Pressable
                  key={label}
                  style={styles.chip}
                  onPress={() => setNote(label)}
                >
                  <Text style={styles.chipText}>{label}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={[styles.muted, styles.hint]}>
              The new version replaces this one.
            </Text>
          </View>

          <View style={styles.divider} />
          <View style={styles.footer}>
            <Pressable style={[styles.button, styles.cancelBtn]} onPress={close}>
              <Text style={styles.btnText}>Cancel</Text>
            </Pressable>
            <Pressable
              style={[styles.button, styles.regenBtn]}
              onPress={() => {
                onRegenerate?.(note.trim());
                close();
              }}
            >
              <SvgLoader
                svgFilePath="notificationIconSparkle"
                width={14}
                height={14}
                color="#A7F3D0"
              />
              <Text style={[styles.btnText, styles.regenText]}>Regenerate</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default DocumentRegenerateModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(26, 26, 26, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 600,
    height: 340,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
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
    marginBottom: 16,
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
    includeFontPadding: false,
  },
  muted: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  noteBox: {
    height: 56,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D9D7D0',
    paddingLeft: 16,
    paddingRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  noteBoxFocused: {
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
  chips: {
    marginTop: 12,
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: '#F5F4F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  hint: {
    marginTop: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#E8E6E0',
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  cancelBtn: {
    width: 82,
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  regenBtn: {
    width: 136,
    backgroundColor: '#1F1E1C',
  },
  btnText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  regenText: {
    color: '#FFFFFF',
  },
});
