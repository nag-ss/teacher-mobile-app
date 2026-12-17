import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import LiveMonitorHeader from '@/components/live-monitoring/LiveMonitorHeader';
import LiveClassBox from '@/components/live-monitoring/LiveClassBox';
import LiveDetailBox from '@/components/live-monitoring/LiveDetailBox';
import { LIVE_QUIZ_DETAIL } from '@/demoData/liveMonitoringDemoData';

const DashboardScreen = () => {
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
  const [attendanceSent, setAttendanceSent] = useState(false);
  const [quizSent, setQuizSent] = useState(false);
  const [quizEnded, setQuizEnded] = useState(false);
  const quizOver = quizEnded || LIVE_QUIZ_DETAIL.timeOver;

  return (
    <View style={styles.screen}>
      <LiveMonitorHeader />
      <View style={styles.content}>
        <LiveClassBox
          selectedTitle={selectedTitle}
          onSelect={setSelectedTitle}
          attendanceSent={attendanceSent}
          onAttendanceSent={() => setAttendanceSent(true)}
          quizSent={quizSent}
          onQuizSent={() => setQuizSent(true)}
          quizOver={quizOver}
        />
        <LiveDetailBox
          selectedTitle={selectedTitle}
          attendanceSent={attendanceSent}
          quizSent={quizSent}
          quizOver={quizOver}
          onEndQuiz={() => setQuizEnded(true)}
        />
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
  content: {
    flex: 1,
    minHeight: 0,
    flexDirection: 'row',
    gap: 16,
  },
});

export default DashboardScreen;
