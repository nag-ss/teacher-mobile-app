import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';

const Plan = () => (
  <View style={styles.container}>
    <View style={styles.leftBox}>
      <View style={styles.leftTopBar}>
        <Text style={styles.leftTopBarText}>Lectures per chapter</Text>
        <Text style={styles.leftTopBarSubText}>8 chapters · from the syllabus</Text>
      </View>
      <View style={styles.leftYellowBox}>
        <View style={styles.chapterRow}>
          <View style={styles.chapterCircle}>
            <Text style={styles.chapterCircleText}>1</Text>
          </View>
          <View style={styles.chapterInfo}>
            <View style={styles.chapterTitleBox}>
              <Text style={styles.chapterTitleText}>Numbers</Text>
            </View>
            <View style={styles.chapterMetaBox}>
              <Text style={styles.chapterMetaText}>not set</Text>
            </View>
          </View>
          <View style={styles.chapterAction}>
            <Text style={styles.stepperMinus}>−</Text>
            <Text style={styles.chapterActionText}>0</Text>
            <Text style={styles.stepperPlus}>+</Text>
          </View>
          <View style={styles.generateButton}>
            <Text style={styles.generateButtonText}>Generate</Text>
          </View>
        </View>
        <View style={styles.chapterDivider} />
      </View>
    </View>
    <View style={styles.rightBox}>
      <View style={styles.rightTopBar}>
        <Text style={styles.rightTopBarText}>The year so far</Text>
      </View>
      <View style={styles.rightStatBox}>
        <Text style={styles.rightStatText}>0 lectures</Text>
      </View>
      <View style={styles.rightEmptyBox}>
        <Text style={styles.rightEmptyText}>Nothing generated yet</Text>
      </View>
      <View style={styles.rightActionBox}>
        <View style={styles.rightActionInner}>
          <View style={styles.rightActionTitleBox}>
            <Text style={styles.rightActionTitleText}>
              One lecture = one 50-minute class. One plan for
            </Text>
          </View>
          <View style={styles.rightActionMetaBox}>
            <Text style={styles.rightActionMetaText}>VIII-A and VIII-B</Text>
          </View>
        </View>
      </View>
      <View style={styles.rightFooterBox}>
        <View style={styles.rightFooterInner}>
          <Text style={styles.rightFooterText}>
            Generate one chapter at a time with its button, or all of them here.
          </Text>
        </View>
      </View>
      <View style={styles.rightBottomActions}>
        <View style={styles.rightGenerateAllButton}>
          <View style={styles.rightGenerateAllLabel}>
            <View style={styles.rightGenerateAllIcon}>
              <SvgLoader svgFilePath="generateIcon" width={14} height={14} />
            </View>
            <Text style={styles.rightGenerateAllText}>Generate all</Text>
          </View>
        </View>
        <View style={styles.rightHintBox}>
          <Text style={styles.rightHintText}>
            Set the number of lectures for at least one chapter.
          </Text>
        </View>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 0,
    flexDirection: 'row',
    gap: 16,
  },
  leftBox: {
    flex: 740,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    padding: 20,
    gap: 8,
  },
  leftTopBar: {
    width: '100%',
    height: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftTopBarText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_600SemiBold',
    includeFontPadding: false,
  },
  leftTopBarSubText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  leftYellowBox: {
    width: '100%',
    flex: 523,
    minHeight: 0,
  },
  chapterRow: {
    width: '100%',
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  chapterCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  chapterCircleText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#1F1E1C',
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
  },
  chapterInfo: {
    flex: 1,
    height: 43,
    justifyContent: 'center',
    gap: 4,
  },
  chapterTitleBox: {
    width: '100%',
    height: 24,
    justifyContent: 'center',
  },
  chapterTitleText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  chapterMetaBox: {
    width: '100%',
    height: 14,
    justifyContent: 'center',
  },
  chapterMetaText: {
    fontSize: 12,
    lineHeight: 14,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  chapterAction: {
    width: 138,
    height: 47,
    borderWidth: 1,
    borderColor: '#B5B2AA',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  stepperMinus: {
    fontSize: 18,
    lineHeight: 20,
    color: '#B5B2AA',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  chapterActionText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
  },
  stepperPlus: {
    fontSize: 18,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  generateButton: {
    width: 112,
    height: 47,
    borderWidth: 1,
    borderColor: '#B5B2AA',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  generateButtonText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#B5B2AA',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  chapterDivider: {
    width: '100%',
    height: 1,
    backgroundColor: '#D9D7D0',
    marginTop: 8,
  },
  rightBox: {
    flex: 412,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
  },
  rightTopBar: {
    width: '100%',
    height: 24,
    justifyContent: 'center',
  },
  rightTopBarText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  rightStatBox: {
    width: '100%',
    height: 44,
    justifyContent: 'center',
  },
  rightStatText: {
    fontSize: 32,
    lineHeight: 40,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  rightEmptyBox: {
    width: '100%',
    height: 20,
    justifyContent: 'center',
  },
  rightEmptyText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  rightActionBox: {
    width: '100%',
    height: 56,
    justifyContent: 'flex-end',
  },
  rightActionInner: {
    width: '100%',
    height: 40,
    justifyContent: 'center',
  },
  rightActionTitleBox: {
    width: '100%',
    height: 20,
    justifyContent: 'center',
  },
  rightActionTitleText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4A4844',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  rightActionMetaBox: {
    width: '100%',
    height: 16,
    marginTop: 6,
    justifyContent: 'center',
  },
  rightActionMetaText: {
    fontSize: 14,
    lineHeight: 16,
    color: '#4A4844',
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
  },
  rightFooterBox: {
    width: '100%',
    height: 48,
    marginTop: 6,
    justifyContent: 'flex-end',
  },
  rightFooterInner: {
    width: '100%',
    height: 40,
    justifyContent: 'center',
  },
  rightFooterText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  rightBottomActions: {
    width: '100%',
    marginTop: 'auto',
    gap: 8,
  },
  rightGenerateAllButton: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: '#B5B2AA',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightGenerateAllLabel: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  rightGenerateAllIcon: {
    width: 14,
    height: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightGenerateAllText: {
    fontSize: 16,
    lineHeight: 20,
    color: '#B5B2AA',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  rightHintBox: {
    width: '100%',
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightHintText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
    textAlign: 'center',
  },
});

export default Plan;
