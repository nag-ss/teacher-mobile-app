import { useEffect, useState } from 'react';
import { Keyboard, StyleSheet, Text, View } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { useKeyboardDownNudge } from '@/components/staffroom/Modals/hooks/useKeyboardDownNudge';
import ModalShell from '@/components/class-activities/ui/ModalShell';
import ModalHeader from '@/components/class-activities/ui/ModalHeader';
import ModalFooter from '@/components/class-activities/ui/ModalFooter';
import NoteWithMicField from '@/components/class-activities/ui/NoteWithMicField';
import SuggestionChips from '@/components/class-activities/ui/SuggestionChips';
import {
  OutlineButton,
  PrimaryButton,
} from '@/components/class-activities/ui/ModalButtons';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

const SUGGESTIONS = ['Easier', 'Harder', 'Shorter', 'More examples'] as const;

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
    <ModalShell
      visible={show}
      onClose={close}
      width={600}
      height={340}
      boxStyle={keyboardStyle}
    >
      <View style={styles.content}>
        <ModalHeader
          title="What should change?"
          subtitle={subtitle}
          onClose={close}
          closeColor={modalTokens.closeMuted}
          closeSize={14}
          style={styles.header}
        />

        <NoteWithMicField
          value={note}
          onChangeText={setNote}
          placeholder="e.g. Fewer hard questions, add worked examples"
          focused={focused}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          thickBorder
        />

        <SuggestionChips labels={SUGGESTIONS} onSelect={setNote} />

        <Text style={styles.hint}>The new version replaces this one.</Text>
      </View>

      <ModalFooter>
        <OutlineButton label="Cancel" onPress={close} />
        <PrimaryButton
          label="Regenerate"
          onPress={() => {
            onRegenerate?.(note.trim());
            close();
          }}
          icon={
            <SvgLoader
              svgFilePath="notificationIconSparkle"
              width={14}
              height={14}
              color={modalTokens.sparkle}
            />
          }
        />
      </ModalFooter>
    </ModalShell>
  );
};

export default DocumentRegenerateModal;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: 24,
    paddingBottom: 0,
  },
  header: {
    marginBottom: 16,
  },
  hint: {
    marginTop: 12,
    fontSize: 12,
    lineHeight: 16,
    color: modalTokens.muted,
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});
