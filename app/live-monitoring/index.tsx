import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import LiveMonitorHeader from '@/components/live-monitoring/layout/LiveMonitorHeader';
import LiveClassBox from '@/components/live-monitoring/layout/LiveClassBox';
import LiveDetailBox from '@/components/live-monitoring/layout/LiveDetailBox';
import ClassEndingSoonModal from '@/components/live-monitoring/modals/ClassEndingSoonModal';
import EndQuizModal from '@/components/live-monitoring/modals/EndQuizModal';
import StudentNameList from '@/components/live-monitoring/students/StudentNameList';
import type { LiveClassSelectInfo } from '@/components/live-monitoring/types';
import Toast from '@/components/Toast/Toast';
import { useToastMessage } from '@/components/Toast/useToastMessage';
import {
  LIVE_ATTENDANCE,
  LIVE_ATTENDANCE_EVERYONE,
  LIVE_NOTEBOOK,
  LIVE_NOTEBOOK_DETAIL,
  LIVE_NOTEBOOK_EVERYONE,
  LIVE_QUIZ,
  LIVE_QUIZ_DETAIL,
  LIVE_QUIZ_EVERYONE,
} from '@/demoData/liveMonitoringDemoData';

const DashboardScreen = () => {
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
  const [selectedKind, setSelectedKind] =
    useState<LiveClassSelectInfo['kind'] | null>(null);
  const [selectedSent, setSelectedSent] = useState(false);
  const [attendanceSent, setAttendanceSent] = useState(false);
  const [quizSent, setQuizSent] = useState(false);
  const [notebookSent, setNotebookSent] = useState(false);
  const [notebookResults, setNotebookResults] = useState(false);
  const [quizResults, setQuizResults] = useState(false);
  const [quizEnded, setQuizEnded] = useState(false);
  const [endQuizOpen, setEndQuizOpen] = useState(false);
  const quizOver = quizEnded || LIVE_QUIZ_DETAIL.timeOver;
  const notebookFinished = LIVE_NOTEBOOK_DETAIL.checkingDone || LIVE_NOTEBOOK_DETAIL.closed;
  const notebookOver = notebookResults || notebookFinished;
  const { toastMessage, showToast } = useToastMessage();
  const [studentList, setStudentList] = useState<'attendance' | 'marks' | 'notebooks' | null>(null);

  const everyone = studentList
    ? { notebooks: LIVE_NOTEBOOK_EVERYONE, marks: LIVE_QUIZ_EVERYONE, attendance: LIVE_ATTENDANCE_EVERYONE }[
        studentList
      ]
    : null;

  const selectRow = (title: string, info: LiveClassSelectInfo) => {
    if (info.kind !== 'quiz' && !quizOver) setQuizResults(false);
    setSelectedTitle(title);
    setSelectedKind(info.kind);
    setSelectedSent(info.sent);
  };

  return (
    <View style={styles.screen}>
      <LiveMonitorHeader
        showBack={studentList != null}
        onStudents={() => setStudentList('attendance')}
        onBack={() => setStudentList(null)}
        title={everyone?.title}
        pill={everyone?.pill}
        subtitle={everyone?.subtitle}
      />
      <ClassEndingSoonModal />
      <EndQuizModal
        visible={endQuizOpen}
        onCancel={() => setEndQuizOpen(false)}
        onConfirm={() => {
          setEndQuizOpen(false);
          setQuizEnded(true);
        }}
      />
      {studentList ? (
        <StudentNameList mode={studentList} />
      ) : (
      <View style={styles.content}>
        <View style={styles.classColumn}>
          <LiveClassBox
            selectedTitle={selectedTitle}
            onSelect={selectRow}
            attendanceSent={attendanceSent}
            onAttendanceSent={() => {
              setAttendanceSent(true);
              showToast(LIVE_ATTENDANCE.sentToast);
            }}
            onOpenAttendance={() => setStudentList('attendance')}
            quizSent={quizSent}
            onQuizSent={() => {
              setQuizSent(true);
              showToast(LIVE_QUIZ.sentToast);
            }}
            notebookSent={notebookSent}
            notebookFinished={notebookFinished}
            onNotebookSent={() => {
              setNotebookSent(true);
              showToast(LIVE_NOTEBOOK.sentToast);
            }}
            quizOver={quizOver}
          />
          <Toast message={toastMessage} />
        </View>
        <View style={styles.detailColumn}>
          <LiveDetailBox
            selectedKind={selectedKind}
            selectedSent={selectedSent}
            notebookOver={notebookOver}
            onSeeNotebookResults={() => setNotebookResults(true)}
            quizOver={quizOver}
            quizResults={quizResults}
            onSeeQuizResults={() => setQuizResults(true)}
            onEndQuiz={() => setEndQuizOpen(true)}
            onSeeAllStudents={() => setStudentList('marks')}
            onSeeAllNotebooks={() => setStudentList('notebooks')}
          />
        </View>
      </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E4E2DC',
    padding: 24,
  },
  content: {
    flex: 1,
    minHeight: 0,
    flexDirection: 'row',
    gap: 16,
  },
  classColumn: {
    flex: 676,
    minWidth: 0,
    minHeight: 0,
  },
  detailColumn: {
    flex: 472,
    minWidth: 0,
    minHeight: 0,
  },
});

export default DashboardScreen;
