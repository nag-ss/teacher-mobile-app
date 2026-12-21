import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import StudentAssessmentModal from '@/components/staffroom/Modals/StudentAssessmentModal';
import { ASSESSMENT_STUDENTS } from '@/demoData/assessmentsDemoData';

const AssessmentStudents = ({ classTitle }: { classTitle: string }) => {
  const [student, setStudent] = useState<
    (typeof ASSESSMENT_STUDENTS.students)[number] | null
  >(null);

  return (
    <View style={styles.panel}>
      <View style={styles.header}>
        <Text style={styles.title}>{ASSESSMENT_STUDENTS.title}</Text>
        <Text style={styles.sort}>{ASSESSMENT_STUDENTS.sort}</Text>
      </View>
      <FlatList
        style={styles.list}
        data={ASSESSMENT_STUDENTS.students}
        keyExtractor={(item) => item.name}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable style={styles.row} onPress={() => setStudent(item)}>
            <View style={styles.avatar}>
              <Text style={styles.initials}>
                {item.name
                  .split(' ')
                  .map((part) => part[0])
                  .join('')}
              </Text>
            </View>
            <Text style={styles.name} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.score}>
              {item.score}/{ASSESSMENT_STUDENTS.max}
            </Text>
            <SvgLoader
              svgFilePath="rightChevron"
              width={16}
              height={16}
              color="#6F6C66"
            />
          </Pressable>
        )}
      />
      {student ? (
        <StudentAssessmentModal
          student={student}
          classTitle={classTitle}
          onClose={() => setStudent(null)}
        />
      ) : null}
    </View>
  );
};

export default AssessmentStudents;

const styles = StyleSheet.create({
  panel: {
    flex: 472,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: {
    height: 24,
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_600SemiBold',
    includeFontPadding: false,
  },
  sort: {
    height: 20,
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  list: {
    flex: 1,
    minHeight: 0,
    maxHeight: 56 * 9,
  },
  row: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E2DC',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontSize: 12,
    lineHeight: 16,
    color: '#4A4844',
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
  },
  name: {
    flex: 1,
    minWidth: 0,
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  score: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});
