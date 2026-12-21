import { LIVE_CLASS_END } from '@/demoData/liveMonitoringDemoData';
import ConfirmModal from '@/components/class-activities/ui/ConfirmModal';

const EndClassModal = ({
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
    title={LIVE_CLASS_END.title}
    meta={LIVE_CLASS_END.meta}
    body={LIVE_CLASS_END.body}
    cancelLabel={LIVE_CLASS_END.cancelLabel}
    confirmLabel={LIVE_CLASS_END.endLabel}
    onCancel={onCancel}
    onConfirm={onConfirm}
    width={520}
    height={248}
    confirmDanger
  />
);

export default EndClassModal;
