import { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

type ModalFooterProps = {
  children: ReactNode;
  style?: ViewStyle;
};

const ModalFooter = ({ children, style }: ModalFooterProps) => (
  <View>
    <View style={styles.divider} />
    <View style={[styles.footer, style]}>{children}</View>
  </View>
);

export default ModalFooter;

const styles = StyleSheet.create({
  divider: {
    height: 1,
    backgroundColor: modalTokens.divider,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
});
