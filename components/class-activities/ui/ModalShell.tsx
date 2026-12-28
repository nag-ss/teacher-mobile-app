import { ReactNode } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  View,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

type ModalShellProps = {
  visible: boolean;
  onClose: () => void;
  width: number;
  height?: number;
  children: ReactNode;
  dismissOnBackdrop?: boolean;
  boxStyle?: StyleProp<ViewStyle>;
  statusBarTranslucent?: boolean;
};

const ModalShell = ({
  visible,
  onClose,
  width,
  height,
  children,
  dismissOnBackdrop = true,
  boxStyle,
  statusBarTranslucent,
}: ModalShellProps) => (
  <Modal
    visible={visible}
    transparent
    animationType="fade"
    statusBarTranslucent={statusBarTranslucent}
    presentationStyle={statusBarTranslucent ? 'overFullScreen' : undefined}
    onRequestClose={onClose}
  >
    <View style={styles.overlay}>
      {dismissOnBackdrop ? (
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      ) : null}
      <View style={[styles.box, { width, height }, boxStyle]}>{children}</View>
    </View>
  </Modal>
);

export default ModalShell;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: modalTokens.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    backgroundColor: modalTokens.white,
    borderRadius: 24,
    overflow: 'hidden',
  },
});
