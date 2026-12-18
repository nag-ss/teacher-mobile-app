import { LIVE_QUIZ_END } from '@/demoData/liveMonitoringDemoData';
import ConfirmModal from '@/components/class-activities/ui/ConfirmModal';

const EndQuizModal = ({
  visible,
  onCancel,
  onConfirm,
}: {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) => (
  <ConfirmModal
    visible={visible}
    title={LIVE_QUIZ_END.title}
    meta={LIVE_QUIZ_END.meta}
    body={LIVE_QUIZ_END.body}
    cancelLabel={LIVE_QUIZ_END.cancelLabel}
    confirmLabel={LIVE_QUIZ_END.endLabel}
    onCancel={onCancel}
    onConfirm={onConfirm}
  />
);

export default EndQuizModal;
