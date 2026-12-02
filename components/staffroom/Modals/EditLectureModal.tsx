import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Modal,
  TextInput,
} from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { useKeyboardDownNudge } from './hooks/useKeyboardDownNudge';

const MODAL_WIDTH = 640;
const MODAL_HEIGHT = 404;

type Props = {
  visible: boolean;
  initialTitle: string;
  subtitle: string;
  onClose: () => void;
  onSave: (title: string) => void;
};

const EditLectureModal = ({
  visible,
  initialTitle,
  subtitle,
  onClose,
  onSave,
}: Props) => {
  const [title, setTitle] = useState(initialTitle);
  const keyboardStyle = useKeyboardDownNudge(visible);

  useEffect(() => {
    if (visible) setTitle(initialTitle);
  }, [visible, initialTitle]);

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={[styles.modal, keyboardStyle]}>
          <View style={styles.header}>
            <View style={styles.headerInner}>
              <Text style={styles.title}>Edit</Text>
              <Text style={styles.subtitle}>{subtitle}</Text>
            </View>
            <Pressable style={styles.close} onPress={onClose} hitSlop={8}>
              <SvgLoader
                svgFilePath="timelinePopupClose"
                width={14}
                height={14}
                color="#1F1E1C"
              />
            </Pressable>
          </View>

          <View style={styles.body}>
            <Text style={styles.fieldLabel}>Title</Text>
            <TextInput
              style={styles.titleInput}
              value={title}
              onChangeText={setTitle}
              placeholder="Add title"
              placeholderTextColor="#B5B2AA"
              selectionColor="#1F1E1C"
            />
            <View style={styles.hintBox}>
              <SvgLoader
                svgFilePath="editPen"
                width={12}
                height={12}
                color="#6F6C66"
              />
              <Text style={styles.hintText}>Type, or write with the S Pen</Text>
            </View>
            <View style={styles.topicsLabel}>
              <Text style={styles.fieldLabel}>Topics it covers</Text>
            </View>
            <View style={styles.topicsRow}>
              <View style={styles.topicChip}>
                <Text style={styles.topicChipText}>(a + b)²</Text>
              </View>
              <View style={styles.addTopicBox}>
                <Text style={styles.addTopicText}>+ Add a topic</Text>
              </View>
            </View>
            <View style={styles.topicsHint}>
              <Text style={styles.topicsHintText}>
                Topics decide what goes to Skipped if the chapter ends early.
              </Text>
            </View>
          </View>

          <View style={styles.dividerSlot}>
            <View style={styles.divider} />
          </View>

          <View style={styles.footer}>
            <Pressable
              style={[styles.button, styles.buttonSecondary]}
              onPress={onClose}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </Pressable>
            <Pressable style={styles.button} onPress={() => onSave(title)}>
              <Text style={[styles.buttonText, styles.buttonPrimaryText]}>
                Save
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(26, 26, 26, 0.45)',
  },
  modal: {
    width: MODAL_WIDTH,
    height: MODAL_HEIGHT,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    padding: 20,
  },
  header: {
    height: 72,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  headerInner: {
    flex: 1,
    height: 48,
    justifyContent: 'center',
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
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  body: {
    gap: 8,
  },
  fieldLabel: {
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#4A4844',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  titleInput: {
    height: 52,
    borderWidth: 1,
    borderColor: '#1F1E1C',
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  hintBox: {
    minHeight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    overflow: 'visible',
  },
  hintText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  topicsLabel: {
    height: 26,
    justifyContent: 'flex-end',
  },
  topicsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  topicChip: {
    height: 32,
    backgroundColor: '#F1EFEA',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  topicChipText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  addTopicBox: {
    height: 32,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderStyle: 'dashed',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  addTopicText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#8A8880',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  topicsHint: {
    height: 26,
    justifyContent: 'flex-end',
  },
  topicsHintText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  dividerSlot: {
    flex: 1,
    justifyContent: 'center',
  },
  divider: {
    height: 1,
    marginHorizontal: -20,
    backgroundColor: '#D9D7D0',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 8,
  },
  button: {
    width: 82,
    height: 40,
    backgroundColor: '#1F1E1C',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSecondary: {
    backgroundColor: '#ECEAE4',
  },
  buttonText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  buttonPrimaryText: {
    color: '#FFFFFF',
  },
});

export default EditLectureModal;
