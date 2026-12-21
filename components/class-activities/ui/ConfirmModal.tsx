import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ModalShell from '@/components/class-activities/ui/ModalShell';
import ModalHeader from '@/components/class-activities/ui/ModalHeader';
import ModalFooter from '@/components/class-activities/ui/ModalFooter';
import {
  DangerButton,
  OutlineButton,
  PrimaryButton,
} from '@/components/class-activities/ui/ModalButtons';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

type ConfirmModalProps = {
  visible: boolean;
  title: string;
  meta?: string;
  body: string;
  cancelLabel: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
  width?: number;
  height?: number;
  confirmIcon?: ReactNode;
  confirmDanger?: boolean;
};

const ConfirmModal = ({
  visible,
  title,
  meta,
  body,
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
  width = 520,
  height = 248,
  confirmIcon,
  confirmDanger,
}: ConfirmModalProps) => (
  <ModalShell
    visible={visible}
    onClose={onCancel}
    width={width}
    height={height}
    dismissOnBackdrop={false}
    statusBarTranslucent
  >
    <View style={styles.body}>
      <ModalHeader
        title={title}
        subtitle={meta}
        subtitleSize="md"
        onClose={onCancel}
        gap={8}
      />
      <Text style={styles.bodyText}>{body}</Text>
    </View>
    <ModalFooter>
      <OutlineButton
        label={cancelLabel}
        onPress={onCancel}
        style={styles.shortBtn}
      />
      {confirmDanger ? (
        <DangerButton
          label={confirmLabel}
          onPress={onConfirm}
          style={styles.shortBtn}
          icon={confirmIcon}
        />
      ) : (
        <PrimaryButton
          label={confirmLabel}
          onPress={onConfirm}
          style={styles.shortBtn}
          icon={confirmIcon}
        />
      )}
    </ModalFooter>
  </ModalShell>
);

export default ConfirmModal;

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingTop: 24,
    paddingHorizontal: 24,
  },
  bodyText: {
    marginTop: 16,
    fontSize: 14,
    lineHeight: 20,
    color: modalTokens.ink,
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  shortBtn: {
    height: 40,
  },
});
