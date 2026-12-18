import { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  TextInput,
} from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { useKeyboardDownNudge } from '@/components/staffroom/Modals/hooks/useKeyboardDownNudge';

export type NewNotebookCheckSettings = {
  title: string;
  instruction: string;
};

type AddNotebookCheckModalProps = {
  show: boolean;
  subtitle?: string;
  onCancel?: () => void;
  onCreate?: (settings: NewNotebookCheckSettings) => void;
};

const AddNotebookCheckModal = ({
  show,
  subtitle = 'Live class · Splitting · signs',
  onCancel,
  onCreate,
}: AddNotebookCheckModalProps) => {
  const [title, setTitle] = useState('');
  const [instruction, setInstruction] = useState('');
  const [focused, setFocused] = useState<'title' | 'instruction' | null>(null);
  const keyboardStyle = useKeyboardDownNudge(show);

  useEffect(() => {
    if (!show) return;
    setTitle('');
    setInstruction('');
    setFocused(null);
  }, [show]);

  return (
    <Modal
      visible={show}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onCancel} />
        <View style={[styles.box, keyboardStyle]}>
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={styles.headerText}>
                <Text style={styles.title}>New Notebook Check</Text>
                <Text style={styles.muted}>{subtitle}</Text>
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

            <Text style={styles.fieldLabel}>Title</Text>
            <TextInput
              style={[
                styles.input,
                styles.titleInput,
                focused === 'title' && styles.inputOn,
              ]}
              value={title}
              onChangeText={setTitle}
              placeholder="Check step for splitting"
              placeholderTextColor="#B5B2AA"
              selectionColor="#1F1E1C"
              onFocus={() => setFocused('title')}
              onBlur={() => setFocused(null)}
            />

            <Text style={[styles.fieldLabel, styles.checkLabel]}>
              What should SuperSlate check?
            </Text>
            <TextInput
              style={[
                styles.input,
                styles.instructionInput,
                focused === 'instruction' && styles.inputOn,
              ]}
              value={instruction}
              onChangeText={setInstruction}
              placeholder="Describe what to check"
              placeholderTextColor="#B5B2AA"
              selectionColor="#1F1E1C"
              multiline
              textAlignVertical="top"
              onFocus={() => setFocused('instruction')}
              onBlur={() => setFocused(null)}
            />

            <View style={styles.hintBox}>
              <SvgLoader
                svgFilePath="editPen"
                width={12}
                height={12}
                color="#6F6C66"
              />
              <Text style={styles.muted}>Type, or write with the S Pen</Text>
            </View>
          </View>

          <View style={styles.divider} />
          <View style={styles.footer}>
            <Pressable
              style={[styles.button, styles.buttonCancel]}
              onPress={onCancel}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </Pressable>
            <Pressable
              style={[styles.button, styles.buttonCreate]}
              onPress={() => {
                onCreate?.({
                  title: title.trim(),
                  instruction: instruction.trim(),
                });
                onCancel?.();
              }}
            >
              <Text style={[styles.buttonText, styles.buttonCreateText]}>
                Create
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default AddNotebookCheckModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(26, 26, 26, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 640,
    height: 460,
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
    height: 28,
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
  },
  fieldLabel: {
    height: 28,
    fontSize: 12,
    lineHeight: 28,
    color: '#4A4844',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  checkLabel: {
    marginTop: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
  },
  titleInput: {
    height: 50,
  },
  instructionInput: {
    height: 120,
    paddingVertical: 12,
  },
  inputOn: {
    borderColor: '#1F1E1C',
    borderWidth: 2,
  },
  hintBox: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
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
    width: 82,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonCancel: {
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  buttonCreate: {
    backgroundColor: '#1F1E1C',
  },
  buttonText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  buttonCreateText: {
    color: '#FFFFFF',
  },
});
