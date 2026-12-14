import React from 'react';
import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';

interface AddQuizModalProps {
  show: boolean;
  onCancel?: () => void;
}

const AddQuizModal = ({ show, onCancel }: AddQuizModalProps) => (
  <Modal
    visible={show}
    transparent
    animationType="fade"
    onRequestClose={onCancel}
  >
    <View style={styles.overlay}>
      <Pressable style={StyleSheet.absoluteFill} onPress={onCancel} />
      <View style={styles.box}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.title}>New quiz</Text>
            <Text style={styles.subtitle}>Splitting · signs · second quiz</Text>
          </View>
          <Pressable style={styles.close} onPress={onCancel} hitSlop={8}>
            <SvgLoader
              svgFilePath="timelinePopupClose"
              width={14}
              height={14}
              color="#1F1E1C"
            />
          </Pressable>
        </View>

        <View style={styles.body}>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Objective questions</Text>
            <View style={styles.stepper}>
              <Text style={styles.stepperBtn}>−</Text>
              <Text style={styles.stepperValue}>1</Text>
              <Text style={styles.stepperBtn}>+</Text>
            </View>
          </View>
          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.rowLabel}>Subjective questions</Text>
            <View style={styles.stepper}>
              <Text style={styles.stepperBtn}>−</Text>
              <Text style={styles.stepperValue}>0</Text>
              <Text style={styles.stepperBtn}>+</Text>
            </View>
          </View>
          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.rowLabel}>Difficulty</Text>
            <View style={styles.difficultyGroup}>
              <View style={[styles.difficultyChip, styles.difficultyChipOn]}>
                <Text style={[styles.difficultyChipText, styles.difficultyChipTextOn]}>
                  Easy
                </Text>
              </View>
              <View style={styles.difficultyChip}>
                <Text style={styles.difficultyChipText}>Moderate</Text>
              </View>
              <View style={styles.difficultyChip}>
                <Text style={styles.difficultyChipText}>Hard</Text>
              </View>
            </View>
          </View>
          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.rowLabel}>Time</Text>
            <View style={styles.stepper}>
              <Text style={styles.stepperBtn}>−</Text>
              <Text style={styles.stepperValue}>2 min</Text>
              <Text style={styles.stepperBtn}>+</Text>
            </View>
          </View>
          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.rowLabel}>Total marks</Text>
            <View style={styles.stepper}>
              <Text style={styles.stepperBtn}>−</Text>
              <Text style={styles.stepperValue}>5</Text>
              <Text style={styles.stepperBtn}>+</Text>
            </View>
          </View>
          <View style={styles.divider} />

          <View style={styles.hints}>
            <Text style={styles.hintText}>
              In steps of 5 · SuperSlate shares them across the questions.
            </Text>
            <Text style={styles.hintText}>
              Time comes out of teaching:{' '}
              <Text style={styles.hintBold}>Teaching 38 · Quiz 10 · Quiz 2</Text>
            </Text>
          </View>
        </View>

        <View style={styles.footerDivider} />
        <View style={styles.footer}>
          <Pressable style={[styles.button, styles.buttonCancel]} onPress={onCancel}>
            <Text style={styles.buttonText}>Cancel</Text>
          </Pressable>
          <Pressable style={[styles.button, styles.buttonCreate]}>
            <Text style={[styles.buttonText, styles.buttonCreateText]}>
              Create quiz
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  </Modal>
);

export default AddQuizModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(26, 26, 26, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 640,
    height: 616,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 8,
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
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
  },
  body: {
    flex: 1,
  },
  row: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowLabel: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
  },
  divider: {
    height: 1,
    backgroundColor: '#E8E6E0',
  },
  stepper: {
    width: 170,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  stepperBtn: {
    fontSize: 18,
    lineHeight: 22,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
  },
  stepperValue: {
    minWidth: 40,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_700Bold',
  },
  difficultyGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  difficultyChip: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  difficultyChipOn: {
    backgroundColor: '#1F1E1C',
    borderColor: '#1F1E1C',
  },
  difficultyChipText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  difficultyChipTextOn: {
    color: '#FFFFFF',
  },
  hints: {
    marginTop: 24,
    gap: 4,
  },
  hintText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
  },
  hintBold: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_700Bold',
  },
  footerDivider: {
    height: 1,
    marginHorizontal: -24,
    backgroundColor: '#E8E6E0',
  },
  footer: {
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  button: {
    height: 48,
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
  buttonCreate: {
    width: 112,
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
