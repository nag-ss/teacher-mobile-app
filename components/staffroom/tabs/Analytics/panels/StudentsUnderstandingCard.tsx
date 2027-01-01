import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  type StyleProp,
  type TextStyle,
} from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import {
  ANALYTICS_STUDENTS_UNDERSTANDING,
  getStudentsUnderstanding,
} from '@/demoData/analyticsDemoData';

const ChevronAction = ({
  label,
  textStyle,
}: {
  label: string;
  textStyle: StyleProp<TextStyle>;
}) => (
  <Pressable style={styles.seeAll}>
    <Text style={textStyle}>{label}</Text>
    <SvgLoader
      svgFilePath="rightChevron"
      width={16}
      height={16}
      color="#1F1E1C"
    />
  </Pressable>
);

const StudentsUnderstandingCard = ({
  chapterName,
  lectureNumber,
}: {
  chapterName: string;
  lectureNumber: number | null;
}) => {
  const { label } = ANALYTICS_STUDENTS_UNDERSTANDING;
  const { top, bottom } = getStudentsUnderstanding(chapterName, lectureNumber);

  const renderStudents = (students: typeof top, scoreColor: string) =>
    Array.from({ length: 3 }, (_, index) => {
      const student = students[index];

      return (
        <Pressable
          key={index}
          style={[styles.row, index < 2 && styles.rowDivider]}
        >
          <Text style={styles.name} numberOfLines={1}>
            {student?.name ?? '—'}
          </Text>
          <Text style={[styles.score, { color: scoreColor }]}>
            {student?.score ?? '—'}
          </Text>
          <SvgLoader
            svgFilePath="rightChevron"
            width={16}
            height={16}
            color="#B5B2AA"
          />
        </Pressable>
      );
    });

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <ChevronAction label="See all" textStyle={styles.action} />
      </View>

      <View>
        <Text style={styles.label}>TOP 3</Text>
        {renderStudents(top, '#2B4EA0')}
      </View>

      <View>
        <Text style={styles.label}>BOTTOM 3</Text>
        {renderStudents(bottom, '#805B20')}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 384,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    gap: 16,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  action: {
    fontSize: 14,
    lineHeight: 16,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  row: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#E4E2DC',
  },
  name: {
    flex: 1,
    minWidth: 0,
    height: 20,
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  score: {
    width: 36,
    flexShrink: 0,
    height: 20,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'Inter_700Bold',
    fontVariant: ['tabular-nums'],
    includeFontPadding: false,
    textAlign: 'right',
  },
});

export default StudentsUnderstandingCard;
