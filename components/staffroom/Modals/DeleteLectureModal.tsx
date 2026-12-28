import React from 'react';
import { View, Text, StyleSheet, Pressable, Modal } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';

const MODAL_WIDTH = 520;
const MODAL_HEIGHT = 248;

type Props = {
  visible: boolean;
  lectureTitle: string;
  subtitle: string;
  message?: string;
  onClose: () => void;
  onConfirm: () => void;
};

const DEFAULT_MESSAGE =
  'Its content is deleted too. Later lectures move up one class.';

const DeleteLectureModal = ({
  visible,
  lectureTitle,
  subtitle,
  message = DEFAULT_MESSAGE,
  onClose,
  onConfirm,
}: Props) => {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={styles.modal}>
          <View style={styles.header}>
            <View style={styles.headerInner}>
              <Text style={styles.title} numberOfLines={2}>
                {`Delete “${lectureTitle}”?`}
              </Text>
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
            <View style={styles.messageBox}>
              <Text style={styles.messageText}>{message}</Text>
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
            <Pressable
              style={[styles.button, styles.buttonDanger]}
              onPress={onConfirm}
            >
              <Text style={[styles.buttonText, styles.buttonPrimaryText]}>
                Delete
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
    minHeight: MODAL_HEIGHT,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    padding: 20,
    paddingBottom: 16,
  },
  header: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
    paddingBottom: 8,
  },
  headerInner: {
    flex: 1,
    minWidth: 0,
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
    paddingTop: 8,
  },
  messageBox: {
    minHeight: 20,
    justifyContent: 'center',
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4A4844',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  dividerSlot: {
    flexGrow: 1,
    minHeight: 24,
    justifyContent: 'flex-end',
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
    paddingTop: 16,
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
  buttonDanger: {
    backgroundColor: '#C9453A',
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

export default DeleteLectureModal;
