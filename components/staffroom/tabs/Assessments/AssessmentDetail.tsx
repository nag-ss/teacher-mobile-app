import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import SvgLoader from '@/utils/SvgLoader';
import ClassAverage from '@/components/staffroom/tabs/Assessments/ClassAverage';
import AssessmentStudents from '@/components/staffroom/tabs/Assessments/AssessmentStudents';
import { DEMO_ASSESSMENTS } from '@/demoData/assessmentsDemoData';
import { DEMO_STAFF_ROOM_CARDS } from '@/demoData/staffRoomDemoData';

const AssessmentDetail = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const assessment = DEMO_ASSESSMENTS.find(
    (item) => item.id === route.params.assessmentId,
  )!;
  const classTitle = DEMO_STAFF_ROOM_CARDS.find(
    (card) => card.id === assessment.classId,
  )!.classTitle;

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
          <SvgLoader
            svgFilePath="classDetailBackArrow"
            width={22}
            height={22}
            color="#1F1E1C"
          />
        </Pressable>

        <View style={styles.titleBlock}>
          <View style={styles.titleRow}>
            <Text style={styles.title} numberOfLines={1}>
              {assessment.kind} · {assessment.title}
            </Text>
            <View style={styles.pill}>
              <Text style={styles.pillText}>
                Lecture {assessment.lectureNumber} · {assessment.topic}
              </Text>
            </View>
          </View>
          <Text style={styles.subtitle}>
            {classTitle} · {assessment.date} · {assessment.took} of {assessment.total} took it · read-only
          </Text>
        </View>

        <Pressable
          style={styles.openBtn}
          onPress={() =>
            navigation.navigate('class-detail', {
              cardId: assessment.classId,
              tab: 'Plan',
              chapterNumber: assessment.chapterNumber,
              lectureNumber: assessment.lectureNumber,
            })
          }
        >
          <Text style={styles.openBtnText}>
            Open lecture {assessment.lectureNumber}
          </Text>
        </Pressable>
      </View>

      <View style={styles.body}>
        <ClassAverage />
        <AssessmentStudents classTitle={classTitle} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E4E2DC',
    padding: 24,
  },
  header: {
    height: 56,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  backBtn: {
    width: 48,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    flex: 1,
    height: 48,
    justifyContent: 'center',
  },
  titleRow: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    flexShrink: 1,
    fontSize: 24,
    lineHeight: 32,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  pill: {
    height: 28,
    paddingHorizontal: 10,
    borderRadius: 14,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#4A4844',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: '#8A8880',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  openBtn: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  openBtnText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  body: {
    flex: 1,
    flexDirection: 'row',
    gap: 16,
  },
});

export default AssessmentDetail;
