import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import ModalShell from '@/components/class-activities/ui/ModalShell';
import ModalHeader from '@/components/class-activities/ui/ModalHeader';
import ModalFooter from '@/components/class-activities/ui/ModalFooter';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

type DocumentPreviewFrameProps = {
  visible: boolean;
  title: string;
  meta: string;
  onClose: () => void;
  footer: ReactNode;
  width?: number;
  height?: number;
};

const DocumentPreviewFrame = ({
  visible,
  title,
  meta,
  onClose,
  footer,
  width = 1000,
  height = 640,
}: DocumentPreviewFrameProps) => (
  <ModalShell
    visible={visible}
    onClose={onClose}
    width={width}
    height={height}
    statusBarTranslucent
  >
    <View style={styles.body}>
      <ModalHeader title={title} subtitle={meta} onClose={onClose} gap={4} />
      <View style={styles.page} />
    </View>
    <ModalFooter style={styles.footer}>
      {footer}
    </ModalFooter>
  </ModalShell>
);

export default DocumentPreviewFrame;

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingTop: 24,
    paddingHorizontal: 24,
  },
  page: {
    height: 450,
    marginTop: 16,
    marginBottom: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: modalTokens.borderSoft,
  },
  footer: {
    justifyContent: 'space-between',
  },
});
