import { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

type ModalFooterProps = {
  children: ReactNode;
  style?: ViewStyle;
  dividerInset?: number;
  noDivider?: boolean;
};

const ModalFooter = ({
  children,
  style,
  dividerInset = 0,
  noDivider,
}: ModalFooterProps) => (
  <View>
    {noDivider ? null : (
      <View style={[styles.divider, { marginHorizontal: dividerInset }]} />
    )}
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
