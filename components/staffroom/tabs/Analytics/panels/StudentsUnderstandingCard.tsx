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
  const { label, homework } = ANALYTICS_STUDENTS_UNDERSTANDING;
  const { top, bottom } = getStudentsUnderstanding(chapterName, lectureNumber);
  const homeworkProgress =
    `${(homework.done / homework.total) * 100}%` as `${number}%`;

  const renderStudents = (students: typeof top, scoreColor: string) =>
    Array.from({ length: 3 }, (_, index) => {
      const student = students[index];

      return (
        <Pressable key={index} style={styles.row}>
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

      <View style={styles.homework}>
        <View style={[styles.header, styles.homeworkHeader]}>
          <Text style={styles.label}>HOMEWORK · NEWEST</Text>
          <ChevronAction label="All homework" textStyle={styles.homeworkAction} />
        </View>

        <View style={styles.homeworkBody}>
          <View style={styles.homeworkRow}>
            <View style={styles.iconBox}>
              <SvgLoader
                svgFilePath="document"
                width={20}
                height={20}
                color="#FFFFFF"
              />
            </View>
            <View style={styles.homeworkText}>
              <Text style={styles.homeworkAction} numberOfLines={1}>
                {homework.title}
              </Text>
              <Text style={styles.meta} numberOfLines={1}>
                {homework.meta}
              </Text>
            </View>
            <ChevronAction label="View" textStyle={styles.homeworkAction} />
          </View>

          <View style={styles.progressRow}>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: homeworkProgress }]} />
            </View>
            <Text style={styles.progressLabel}>
              {homework.done} of {homework.total} in
            </Text>
          </View>
        </View>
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
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
    width: 28,
    height: 20,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
    textAlign: 'right',
  },
  homework: {
    marginTop: 'auto',
    paddingTop: 16,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#E4E2DC',
  },
  homeworkHeader: {
    height: 20,
  },
  homeworkAction: {
    height: 20,
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  homeworkBody: {
    gap: 8,
  },
  homeworkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#1F1E1C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeworkText: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  meta: {
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  progressTrack: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E3E1DA',
    overflow: 'hidden',
  },
  progressFill: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1F1E1C',
  },
  progressLabel: {
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
});

export default StudentsUnderstandingCard;
