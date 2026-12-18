import { LIVE_NOTEBOOK_CHECK, LIVE_QUIZ_PANEL } from '@/demoData/liveMonitoringDemoData';
import StudentSidePanel from '@/components/live-monitoring/students/StudentSidePanel';
import QuizMarksContent from '@/components/live-monitoring/students/QuizMarksContent';
import NotebookCheckContent from '@/components/live-monitoring/students/NotebookCheckContent';

type StudentActivityPanelProps = {
  mode: 'quiz' | 'notebook';
  student: { name: string; score: number } | null;
  onClose: () => void;
};

const StudentActivityPanel = ({
  mode,
  student,
  onClose,
}: StudentActivityPanelProps) => {
  if (mode === 'quiz') {
    return (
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
  }

  return (
    <StudentSidePanel
      student={student}
      meta={LIVE_NOTEBOOK_CHECK.check}
      marksSuffix={LIVE_NOTEBOOK_CHECK.marksSuffix}
      submittedLabel={`${LIVE_NOTEBOOK_CHECK.kind} · ${LIVE_NOTEBOOK_CHECK.submitted}`}
      notebookLabel={LIVE_NOTEBOOK_CHECK.notebook}
      student360Label={LIVE_NOTEBOOK_CHECK.student360}
      onClose={onClose}
    >
      <NotebookCheckContent />
    </StudentSidePanel>
  );
};

export default StudentActivityPanel;
