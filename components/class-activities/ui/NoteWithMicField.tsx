import { Keyboard, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

const MIC_XML = `
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M8 1.5C6.9 1.5 6 2.4 6 3.5V8C6 9.1 6.9 10 8 10C9.1 10 10 9.1 10 8V3.5C10 2.4 9.1 1.5 8 1.5Z" stroke="#6F6C66" stroke-width="1.3"/>
  <path d="M4 7.5V8C4 10.2 5.8 12 8 12C10.2 12 12 10.2 12 8V7.5M8 12V14.5M6 14.5H10" stroke="#6F6C66" stroke-width="1.3" stroke-linecap="round"/>
</svg>
`;

type NoteWithMicFieldProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  focused?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
  thickBorder?: boolean;
  showMic?: boolean;
};

const NoteWithMicField = ({
  value,
  onChangeText,
  placeholder = 'Add a note',
  focused,
  onFocus,
  onBlur,
  thickBorder,
  showMic = true,
}: NoteWithMicFieldProps) => (
  <View
    style={[
      styles.noteBox,
      !showMic && styles.noMic,
      thickBorder && styles.thick,
      focused && styles.noteBoxFocused,
    ]}
  >
    <TextInput
      style={styles.noteInput}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor="#B5B2AA"
      selectionColor={modalTokens.ink}
      onFocus={onFocus}
      onBlur={onBlur}
      blurOnSubmit
      returnKeyType="done"
      onSubmitEditing={() => Keyboard.dismiss()}
    />
    {showMic ? (
      <Pressable
        style={styles.mic}
        hitSlop={6}
        onPress={() => Keyboard.dismiss()}
      >
        <SvgXml xml={MIC_XML} width={16} height={16} />
      </Pressable>
    ) : null}
  </View>
);

export default NoteWithMicField;

const styles = StyleSheet.create({
  noteBox: {
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: modalTokens.border,
    paddingLeft: 16,
    paddingRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  noMic: {
    paddingRight: 16,
  },
  thick: {
    borderWidth: 2,
  },
  noteBoxFocused: {
    borderColor: modalTokens.ink,
    borderWidth: 2,
  },
  noteInput: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: modalTokens.ink,
    fontFamily: 'Inter_400Regular',
    paddingVertical: 0,
  },
  mic: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: modalTokens.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
