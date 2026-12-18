import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import DocumentPreviewFrame from '@/components/class-activities/ui/DocumentPreviewFrame';
import DocumentRegenerateModal from '@/components/class-activities/modals/DocumentRegenerateModal';
import {
  OutlineButton,
  PrimaryButton,
} from '@/components/class-activities/ui/ModalButtons';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

type DocumentCheckModalProps = {
  visible: boolean;
  title: string;
  meta: string;
  showRegenerate?: boolean;
  onClose: () => void;
  onSend?: () => void;
  onRegenerate?: (note: string) => void;
};

const DocumentCheckModal = ({
  visible,
  title,
  meta,
  showRegenerate,
  onClose,
  onSend,
  onRegenerate,
}: DocumentCheckModalProps) => {
  const [showRegen, setShowRegen] = useState(false);
  const kindLabel = title.replace(/\.pdf$/i, '');

  useEffect(() => {
    if (!visible) setShowRegen(false);
  }, [visible]);

  return (
    <>
      <DocumentPreviewFrame
        visible={visible}
        title={title}
        meta={meta}
        onClose={onClose}
        footer={
          <View style={styles.actions}>
            {showRegenerate ? (
              <OutlineButton
                label="Regenerate"
                onPress={() => setShowRegen(true)}
                icon={
                  <SvgLoader
                    svgFilePath="notificationIconSparkle"
                    width={14}
                    height={14}
                    color={modalTokens.green}
                  />
                }
              />
            ) : (
              <View />
            )}
            <View style={styles.trailing}>
              <OutlineButton label="Close" onPress={onClose} />
              <PrimaryButton label="Send to 46 students" onPress={onSend} />
            </View>
          </View>
        }
      />

      <DocumentRegenerateModal
        show={showRegen && visible}
        subtitle={`${kindLabel} · regenerate`}
        onCancel={() => setShowRegen(false)}
        onRegenerate={(note) => {
          setShowRegen(false);
          onRegenerate?.(note);
        }}
      />
    </>
  );
};

export default DocumentCheckModal;

const styles = StyleSheet.create({
  actions: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  trailing: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
