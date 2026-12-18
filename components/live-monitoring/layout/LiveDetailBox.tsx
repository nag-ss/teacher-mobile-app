import { View, StyleSheet } from 'react-native';
import AttendanceDetail from '@/components/live-monitoring/detail/AttendanceDetail';
import EmptyDetail from '@/components/live-monitoring/detail/EmptyDetail';
import NotebookDetail from '@/components/live-monitoring/detail/NotebookDetail';
import QuizDetail from '@/components/live-monitoring/detail/QuizDetail';
import type { LiveActivityKind } from '@/components/live-monitoring/types';

type LiveDetailBoxProps = {
  selectedKind: LiveActivityKind | null;
  selectedSent: boolean;
  notebookOver: boolean;
  onSeeNotebookResults: () => void;
  quizOver: boolean;
  quizResults: boolean;
  onSeeQuizResults: () => void;
  onEndQuiz: () => void;
  onSeeAllStudents: () => void;
  onSeeAllNotebooks: () => void;
  onSeeAttendanceEveryone?: () => void;
};

const LiveDetailBox = ({
  selectedKind,
  selectedSent,
  notebookOver,
  onSeeNotebookResults,
  quizOver,
  quizResults,
  onSeeQuizResults,
  onEndQuiz,
  onSeeAllStudents,
  onSeeAllNotebooks,
  onSeeAttendanceEveryone,
}: LiveDetailBoxProps) => {
  const showQuiz = selectedKind === 'quiz' && selectedSent;
  const showAttendance = selectedKind === 'attendance' && selectedSent;
  const showNotebook = selectedKind === 'notebook' && selectedSent;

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
        <AttendanceDetail onEveryone={onSeeAttendanceEveryone} />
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
