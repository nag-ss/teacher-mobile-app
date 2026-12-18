import React from 'react';
import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';

interface DifficultyChangeModalProps {
  show: boolean;
  difficulty?: string;
  onCancel?: () => void;
  onConfirm?: () => void;
}

const DifficultyChangeModal = ({
  show,
  difficulty = 'Hard',
  onCancel,
  onConfirm,
}: DifficultyChangeModalProps) => (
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
              <Text style={styles.title}>Make the quiz {difficulty}?</Text>
              <Text style={styles.subtitle}>Difficulty</Text>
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

          <Text style={styles.body}>
            SuperSlate rewrites the 5 questions you haven't edited. Your 3
            edited questions stay as they are.
          </Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.divider} />
          <View style={styles.footerActions}>
            <Pressable
              style={[styles.button, styles.buttonCancel]}
              onPress={onCancel}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </Pressable>
            <Pressable
              style={[styles.button, styles.buttonConfirm]}
              onPress={onConfirm ?? onCancel}
            >
              <Text style={[styles.buttonText, styles.buttonConfirmText]}>
                Rewrite 5 questions
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  </Modal>
);

export default DifficultyChangeModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(26, 26, 26, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 560,
    height: 264,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
  },
  content: {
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
  },
  subtitle: {
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4A4844',
    fontFamily: 'Inter_400Regular',
    marginBottom: 24,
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
  buttonConfirm: {
    width: 190,
    backgroundColor: '#1F1E1C',
  },
  buttonText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  buttonConfirmText: {
    color: '#FFFFFF',
  },
});
