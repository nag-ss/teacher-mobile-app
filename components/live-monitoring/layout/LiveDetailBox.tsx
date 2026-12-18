import { View, StyleSheet } from 'react-native';
import { LIVE_ATTENDANCE, LIVE_NOTEBOOK, LIVE_QUIZ } from '@/demoData/liveMonitoringDemoData';
import AttendanceDetail from '@/components/live-monitoring/detail/AttendanceDetail';
import EmptyDetail from '@/components/live-monitoring/detail/EmptyDetail';
import NotebookDetail from '@/components/live-monitoring/detail/NotebookDetail';
import QuizDetail from '@/components/live-monitoring/detail/QuizDetail';

type LiveDetailBoxProps = {
  selectedTitle: string | null;
  attendanceSent: boolean;
  quizSent: boolean;
  notebookSent: boolean;
  notebookOver: boolean;
  onSeeNotebookResults: () => void;
  quizOver: boolean;
  quizResults: boolean;
  onSeeQuizResults: () => void;
  onEndQuiz: () => void;
  onSeeAllStudents: () => void;
  onSeeAllNotebooks: () => void;
};

const LiveDetailBox = ({
  selectedTitle,
  attendanceSent,
  quizSent,
  notebookSent,
  notebookOver,
  onSeeNotebookResults,
  quizOver,
  quizResults,
  onSeeQuizResults,
  onEndQuiz,
  onSeeAllStudents,
  onSeeAllNotebooks,
}: LiveDetailBoxProps) => {
  const showQuiz = quizSent && selectedTitle === LIVE_QUIZ.title;
  const showAttendance = attendanceSent && selectedTitle === LIVE_ATTENDANCE.title;
  const showNotebook = notebookSent && selectedTitle === LIVE_NOTEBOOK.title;

  return (
    <View style={styles.box}>
      {showQuiz ? (
        <QuizDetail
          ended={quizOver}
          showResults={quizResults || quizOver}
          onSeeResults={onSeeQuizResults}
          onEndQuiz={onEndQuiz}
          onSeeAll={onSeeAllStudents}
        />
      ) : showAttendance ? (
        <AttendanceDetail />
      ) : showNotebook ? (
        <NotebookDetail
          results={notebookOver}
          onSeeResults={onSeeNotebookResults}
          onSeeAll={onSeeAllNotebooks}
        />
      ) : (
        <EmptyDetail />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    paddingTop: 28,
  },
});

export default LiveDetailBox;
