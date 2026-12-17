import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import {
  PREP_CLASS_ADD_ROW,
  PREP_CLASS_HEADER,
  type PrepClassIconTone,
  type PrepClassRowIcon,
} from '@/demoData/prepClassDemoData';

const LIVE_CLASS_ROWS: {
  title: string;
  meta: string;
  icon: PrepClassRowIcon | 'sidebarStudent360';
  tone?: PrepClassIconTone;
  action: 'sections' | 'send';
}[] = [
  {
    title: 'Attendance',
    meta: 'Students tap “I’m present” on their tablet',
    icon: 'sidebarStudent360',
    action: 'send',
  },
  {
    title: 'Lesson page',
    meta: 'On the smart board · tick sections as you teach',
    icon: 'lesson',
    action: 'sections',
  },
  {
    title: 'Quiz 1',
    meta: '6 objective, 2 subjective · Moderate · 10 min · 20 marks',
    icon: 'questionMark',
    tone: 'dark',
    action: 'send',
  },
  {
    title: 'Worked example check',
    meta: 'Notebook Check · check the worked example is copied with each step',
    icon: 'notebook',
    action: 'send',
  },
  {
    title: 'Formula sheet.pdf',
    meta: 'Generated · Formula sheet · 1 page',
    icon: 'sheet',
    tone: 'outline',
    action: 'send',
  },
];

const LiveClassBox = () => {
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);

  return (
    <View style={styles.panel}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{PREP_CLASS_HEADER.title}</Text>
        <Text style={styles.headerMeta}>
          Send anything, whenever you’re ready
        </Text>
      </View>

      {LIVE_CLASS_ROWS.map((row) => {
        const tone = row.tone ?? 'light';
        const selected = selectedTitle === row.title;
        return (
          <Pressable
            key={row.title}
            onPress={() => setSelectedTitle(row.title)}
            style={[styles.card, selected && styles.cardSelected]}
          >
            <View
              style={[
                styles.iconBox,
                tone === 'dark' && styles.iconBoxDark,
                tone === 'outline' && styles.iconBoxOutline,
              ]}
            >
              <SvgLoader
                svgFilePath={row.icon}
                width={20}
                height={20}
                color={tone === 'dark' ? '#FFFFFF' : '#4A4844'}
              />
            </View>

            <View style={styles.rowTextCol}>
              <Text style={styles.rowTitle}>{row.title}</Text>
              <Text style={styles.rowMeta}>{row.meta}</Text>
            </View>

            {row.action === 'sections' ? (
              <View style={styles.sections}>
                <Text style={styles.sectionsText}>0 of 6 sections</Text>
                <SvgLoader
                  svgFilePath="rightChevron"
                  width={16}
                  height={16}
                  color="#6F6C66"
                />
              </View>
            ) : (
              <View style={styles.rowButton}>
                <Text style={styles.rowButtonText}>Send</Text>
              </View>
            )}
          </Pressable>
        );
      })}

      <View style={styles.dashedBox}>
        <SvgLoader svgFilePath="plus" width={16} height={16} color="#4A4844" />
        <Text style={styles.addTitle}>{PREP_CLASS_ADD_ROW.title}</Text>
        <Text style={styles.addHint}>{PREP_CLASS_ADD_ROW.hint}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    flex: 676,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    paddingTop: 28,
    gap: 6,
  },
  header: {
    height: 32,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_600SemiBold',
    includeFontPadding: false,
  },
  headerMeta: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  card: {
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cardSelected: {
    backgroundColor: '#F6F5F1',
    borderWidth: 2,
    borderColor: '#1F1E1C',
  },
  dashedBox: {
    height: 48,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderStyle: 'dashed',
    borderRadius: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addTitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4A4844',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  addHint: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxDark: {
    backgroundColor: '#1F1E1C',
  },
  iconBoxOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  rowButton: {
    width: 88,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#1F1E1C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowButtonText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  rowTextCol: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  rowTitle: {
    height: 24,
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  sections: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 0,
    gap: 4,
  },
  sectionsText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  rowMeta: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});

export default LiveClassBox;
