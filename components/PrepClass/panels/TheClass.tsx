import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';

type RowIcon = 'lesson' | 'questionMark' | 'notebook' | 'sheet';
type IconTone = 'light' | 'dark' | 'outline';

type ClassRow = {
  title: string;
  meta: string;
  icon: RowIcon;
  hint?: string;
  tone?: IconTone;
  height?: number;
};

const CLASS_ROWS: ClassRow[] = [
  {
    title: 'Lesson page',
    meta: 'Factorising by splitting the middle term · 6 sections',
    hint: 'Starts with a signs recap · 7 students slipped on Monday',
    icon: 'lesson',
  },
  {
    title: 'Quiz',
    meta: '6 objective, 2 subjective · Moderate · 10 min',
    hint: 'Easier than Monday · last quiz averaged 58%',
    icon: 'questionMark',
    tone: 'dark',
  },
  {
    title: 'Worked example check',
    meta: 'Check the worked example is copied with each step',
    hint: 'Added because 12 notebooks missed it on Monday',
    icon: 'notebook',
  },
  {
    title: 'Formula sheet.pdf',
    meta: 'Generated · Formula sheet · 1 page',
    icon: 'sheet',
    tone: 'outline',
    height: 74,
  },
];

const TheClass = () => (
  <View style={styles.panel}>
    <View style={styles.header}>
      <Text style={styles.headerTitle}>The class</Text>
      <Text style={styles.headerMeta}>
        <Text style={styles.metaBold}>50 min</Text>
        <Text style={styles.metaRegular}> · Teaching 40 · Quiz 10</Text>
      </Text>
    </View>

    {CLASS_ROWS.map((row) => {
      const tone = row.tone ?? 'light';
      return (
        <View key={row.title} style={[styles.card, { height: row.height ?? 90 }]}>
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
            <Text style={styles.rowMeta} numberOfLines={1}>
              {row.meta}
            </Text>
            {row.hint ? (
              <View style={styles.rowHintBox}>
                <SvgLoader
                  svgFilePath="notificationIconSparkle"
                  width={12}
                  height={12}
                  color="#21C17C"
                />
                <Text style={styles.rowHint}>{row.hint}</Text>
              </View>
            ) : null}
          </View>

          <Pressable style={styles.menuButton} hitSlop={8}>
            <SvgLoader
              svgFilePath="dottedMenu"
              width={20}
              height={20}
              color="#1F1E1C"
            />
          </Pressable>
        </View>
      );
    })}
    <Pressable style={styles.dashedBox}>
      <SvgLoader svgFilePath="plus" width={16} height={16} color="#4A4844" />
      <Text style={styles.addTitle}>Add</Text>
      <Text style={styles.addHint}>quiz · Notebook Check · document</Text>
    </Pressable>
  </View>
);

const styles = StyleSheet.create({
  panel: {
    flex: 676,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    gap: 6,
  },
  header: {
    height: 32,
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
    includeFontPadding: false,
  },
  metaBold: {
    fontFamily: 'Inter_700Bold',
  },
  metaRegular: {
    fontFamily: 'Inter_400Regular',
  },
  card: {
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderRadius: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
  menuButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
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
  rowMeta: {
    height: 20,
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  rowHintBox: {
    marginTop: 4,
    minHeight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rowHint: {
    flex: 1,
    minWidth: 0,
    fontSize: 12,
    lineHeight: 16,
    color: '#085041',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});

export default TheClass;
