import { LIVE_NOTEBOOK_CHECK } from '@/demoData/liveMonitoringDemoData';
import StudentSidePanel from '@/components/live-monitoring/students/StudentSidePanel';
import NotebookCheckContent from '@/components/live-monitoring/students/NotebookCheckContent';

const NotebookCheckPanel = ({
  student,
  onClose,
}: {
  student: { name: string; score: number } | null;
  onClose: () => void;
}) => (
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

export default NotebookCheckPanel;
