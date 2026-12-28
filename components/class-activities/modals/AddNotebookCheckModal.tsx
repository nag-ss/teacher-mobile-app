import { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { useKeyboardDownNudge } from '@/components/staffroom/Modals/hooks/useKeyboardDownNudge';
import ModalShell from '@/components/class-activities/ui/ModalShell';
import ModalHeader from '@/components/class-activities/ui/ModalHeader';
import ModalFooter from '@/components/class-activities/ui/ModalFooter';
import {
  OutlineButton,
  PrimaryButton,
} from '@/components/class-activities/ui/ModalButtons';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

export type NewNotebookCheckSettings = {
  title: string;
  instruction: string;
};

type AddNotebookCheckModalProps = {
  show: boolean;
  subtitle?: string;
  /** The check to edit. Leave empty to create a new one. */
  editing?: NewNotebookCheckSettings | null;
  onCancel?: () => void;
  onSubmit?: (settings: NewNotebookCheckSettings) => void;
};

/** Creates a Notebook Check, or edits one when `editing` is set. */
const AddNotebookCheckModal = ({
  show,
  subtitle = 'Live class · Splitting · signs',
  editing,
  onCancel,
  onSubmit,
}: AddNotebookCheckModalProps) => {
  // Set on open, so the text doesn't change while the modal fades out.
  const [isEdit, setIsEdit] = useState(false);
  const [title, setTitle] = useState('');
  const [instruction, setInstruction] = useState('');
  const [focused, setFocused] = useState<'title' | 'instruction' | null>(null);
  // True after Create or Save is pressed with an empty field; marks the empty ones as required
  const [showRequired, setShowRequired] = useState(false);
  const titleRef = useRef<TextInput>(null);
  const instructionRef = useRef<TextInput>(null);
  const keyboardStyle = useKeyboardDownNudge(show);

  const titleMissing = showRequired && !title.trim();
  const instructionMissing = showRequired && !instruction.trim();

  useEffect(() => {
    if (!show) return;
    setIsEdit(!!editing);
    setTitle(editing?.title ?? '');
    setInstruction(editing?.instruction ?? '');
    setFocused(null);
    setShowRequired(false);
  }, [show]); // eslint-disable-line react-hooks/exhaustive-deps

  const close = () => onCancel?.();

  const submit = () => {
    if (!title.trim() || !instruction.trim()) {
      setShowRequired(true);
      (title.trim() ? instructionRef : titleRef).current?.focus();
      return;
    }
    onSubmit?.({ title: title.trim(), instruction: instruction.trim() });
    close();
  };

  return (
    <ModalShell
      visible={show}
      onClose={close}
      width={640}
      height={460}
      boxStyle={keyboardStyle}
    >
      <View style={styles.content}>
        <ModalHeader
          title={isEdit ? 'Edit Notebook Check' : 'New Notebook Check'}
          subtitle={subtitle}
          onClose={close}
          closeColor={modalTokens.closeMuted}
          closeSize={14}
          style={styles.header}
        />

        <Text style={styles.fieldLabel}>
          Title
          {titleMissing && <Text style={styles.required}> · Required</Text>}
        </Text>
        <TextInput
          ref={titleRef}
          style={[
            styles.input,
            styles.titleInput,
            (focused === 'title' || titleMissing) && styles.inputOn,
          ]}
          value={title}
          // Long titles wrap, but Enter or pasted text can't add a new line.
          onChangeText={(text) => setTitle(text.replace(/\n/g, ' '))}
          placeholder="Give this check a title"
          placeholderTextColor="#B5B2AA"
          selectionColor={modalTokens.ink}
          multiline
          blurOnSubmit
          returnKeyType="done"
          textAlignVertical="center"
          onFocus={() => setFocused('title')}
          onBlur={() => setFocused(null)}
        />

        <Text style={[styles.fieldLabel, styles.checkLabel]}>
          What should SuperSlate check?
          {instructionMissing && <Text style={styles.required}> · Required</Text>}
        </Text>
        <TextInput
          ref={instructionRef}
          style={[
            styles.input,
            styles.instructionInput,
            (focused === 'instruction' || instructionMissing) && styles.inputOn,
          ]}
          value={instruction}
          onChangeText={setInstruction}
          placeholder="Describe what to check"
          placeholderTextColor="#B5B2AA"
          selectionColor={modalTokens.ink}
          multiline
          textAlignVertical="top"
          onFocus={() => setFocused('instruction')}
          onBlur={() => setFocused(null)}
        />

        <View style={styles.hintBox}>
          <SvgLoader svgFilePath="editPen" width={12} height={12} color={modalTokens.muted} />
          <Text style={styles.hintText}>Type, or write with the S Pen</Text>
        </View>
      </View>

      <ModalFooter>
        <OutlineButton label="Cancel" onPress={close} />
        <PrimaryButton label={isEdit ? 'Save' : 'Create'} onPress={submit} />
      </ModalFooter>
    </ModalShell>
  );
};

export default AddNotebookCheckModal;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: 24,
    paddingBottom: 0,
  },
  header: {
    marginBottom: 16,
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
    borderColor: modalTokens.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 14,
    lineHeight: 20,
    color: modalTokens.ink,
    fontFamily: 'Inter_400Regular',
  },
  // Grows from one line to two, then scrolls.
  titleInput: {
    minHeight: 50,
    maxHeight: 70,
    paddingVertical: 13,
  },
  instructionInput: {
    height: 120,
    paddingVertical: 12,
  },
  inputOn: {
    borderColor: modalTokens.ink,
    borderWidth: 2,
  },
  required: {
    color: modalTokens.ink,
    fontFamily: 'Inter_700Bold',
  },
  hintBox: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  hintText: {
    fontSize: 12,
    lineHeight: 16,
    color: modalTokens.muted,
    fontFamily: 'Inter_400Regular',
  },
});
