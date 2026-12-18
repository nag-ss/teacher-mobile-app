import { LIVE_QUIZ_PANEL } from '@/demoData/liveMonitoringDemoData';
import StudentSidePanel from '@/components/live-monitoring/students/StudentSidePanel';
import QuizMarksContent from '@/components/live-monitoring/students/QuizMarksContent';

const StudentDetailPanel = ({
  student,
  onClose,
}: {
  student: { name: string; score: number } | null;
  onClose: () => void;
}) => (
  <StudentSidePanel
    student={student}
    meta={`${LIVE_QUIZ_PANEL.quiz} · ${LIVE_QUIZ_PANEL.status}`}
    marksSuffix={LIVE_QUIZ_PANEL.marksSuffix}
    submittedLabel={`· ${LIVE_QUIZ_PANEL.submitted}`}
    notebookLabel={LIVE_QUIZ_PANEL.notebook}
    student360Label={LIVE_QUIZ_PANEL.student360}
    onClose={onClose}
  >
    {student ? <QuizMarksContent student={student} /> : null}
  </StudentSidePanel>
);

export default StudentDetailPanel;
