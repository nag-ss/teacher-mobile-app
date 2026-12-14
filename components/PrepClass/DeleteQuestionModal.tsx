import React from 'react';
import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';

type DeleteQuestionModalProps = {
  show: boolean;
  questionNumber?: number;
  subtitle?: string;
  body?: string;
  onCancel?: () => void;
  onDelete?: () => void;
};

const DeleteQuestionModal = ({
  show,
  questionNumber = 1,
  subtitle = 'Quiz · Splitting · signs',
  body = 'The quiz becomes 5 objective and 2 subjective, and 9 minutes.',
  onCancel,
  onDelete,
}: DeleteQuestionModalProps) => (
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
              <Text style={styles.title} numberOfLines={1}>
                Delete question {questionNumber}?
              </Text>
              <Text style={styles.subtitle} numberOfLines={1}>
                {subtitle}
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

          <Text style={styles.body}>{body}</Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.divider} />
          <View style={styles.footerActions}>
            <Pressable
              style={[styles.button, styles.buttonCancel]}
              onPress={onCancel}
            >
              <Text style={styles.buttonCancelText}>Cancel</Text>
            </Pressable>
            <Pressable
              style={[styles.button, styles.buttonDelete]}
              onPress={onDelete}
            >
              <Text style={styles.buttonDeleteText}>Delete</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  </Modal>
);

export default DeleteQuestionModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(26, 26, 26, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 520,
    height: 248,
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
    paddingRight: 8,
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
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4A4844',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  footer: {
    marginTop: 'auto',
  },
  divider: {
    height: 1,
    backgroundColor: '#E8E6E0',
  },
  footerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  button: {
    height: 40,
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
  buttonDelete: {
    width: 86,
    backgroundColor: '#E5484D',
  },
  buttonCancelText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  buttonDeleteText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
});
