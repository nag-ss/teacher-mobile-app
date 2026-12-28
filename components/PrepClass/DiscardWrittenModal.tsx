import React from 'react';
import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';

type DiscardWrittenModalProps = {
  show: boolean;
  kind?: 'question' | 'answer';
  questionNumber?: number;
  answerNumber?: number;
  onKeepEditing?: () => void;
  onDiscard?: () => void;
};

const DiscardWrittenModal = ({
  show,
  kind = 'question',
  questionNumber = 1,
  answerNumber,
  onKeepEditing,
  onDiscard,
}: DiscardWrittenModalProps) => (
  <Modal
    visible={show}
    transparent
    animationType="fade"
    onRequestClose={onKeepEditing}
  >
    <View style={styles.overlay}>
      <Pressable style={StyleSheet.absoluteFill} onPress={onKeepEditing} />
      <View style={styles.box}>
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={styles.title} numberOfLines={1}>
                Discard what you wrote?
              </Text>
              <Text style={styles.subtitle} numberOfLines={1}>
                {kind === 'answer'
                  ? `Question ${questionNumber} · Answer${answerNumber ? ` ${answerNumber}` : ''}`
                  : `Question ${questionNumber}`}
              </Text>
            </View>
            <Pressable style={styles.close} onPress={onKeepEditing} hitSlop={8}>
              <SvgLoader
                svgFilePath="timelinePopupClose"
                width={14}
                height={14}
                color="#8A8880"
              />
            </Pressable>
          </View>

          <Text style={styles.body}>
            {kind === 'answer'
              ? 'The answer stays as it was.'
              : 'The question stays as it was.'}
          </Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.divider} />
          <View style={styles.footerActions}>
            <Pressable
              style={[styles.button, styles.buttonKeep]}
              onPress={onKeepEditing}
            >
              <Text style={styles.buttonKeepText}>Keep editing</Text>
            </Pressable>
            <Pressable
              style={[styles.button, styles.buttonDiscard]}
              onPress={onDiscard}
            >
              <Text style={styles.buttonDiscardText}>Discard</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  </Modal>
);

export default DiscardWrittenModal;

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
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
    textAlignVertical: 'center',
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
  buttonKeep: {
    width: 119,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  buttonDiscard: {
    width: 86,
    backgroundColor: '#E5484D',
  },
  buttonKeepText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  buttonDiscardText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
});
