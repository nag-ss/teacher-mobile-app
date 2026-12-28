import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

type BaseProps = {
  label: string;
  onPress?: () => void;
  style?: ViewStyle;
  icon?: ReactNode;
  /** Treated as minWidth so label stays on one row. */
  width?: number;
};

export const OutlineButton = ({
  label,
  onPress,
  style,
  icon,
  width,
}: BaseProps) => (
  <Pressable
    style={[styles.button, styles.outline, width != null && { minWidth: width }, style]}
    onPress={onPress}
  >
    {icon}
    <Text style={styles.inkText} numberOfLines={1}>
      {label}
    </Text>
  </Pressable>
);

export const PrimaryButton = ({
  label,
  onPress,
  style,
  icon,
  width,
  disabled,
}: BaseProps & { disabled?: boolean }) => (
  <Pressable
    style={[
      styles.button,
      styles.primary,
      width != null && { minWidth: width },
      disabled && styles.disabled,
      style,
    ]}
    disabled={disabled}
    onPress={onPress}
  >
    {icon}
    <Text style={styles.whiteText} numberOfLines={1}>
      {label}
    </Text>
  </Pressable>
);

export const DangerButton = ({
  label,
  onPress,
  style,
  icon,
  width,
}: BaseProps) => (
  <Pressable
    style={[styles.button, styles.danger, width != null && { minWidth: width }, style]}
    onPress={onPress}
  >
    {icon}
    <Text style={styles.whiteText} numberOfLines={1}>
      {label}
    </Text>
  </Pressable>
);

export const DangerOutlineButton = ({
  label,
  onPress,
  style,
  width,
}: BaseProps) => (
  <Pressable
    style={[styles.button, styles.outline, width != null && { minWidth: width }, style]}
    onPress={onPress}
  >
    <Text style={styles.dangerText} numberOfLines={1}>
      {label}
    </Text>
  </Pressable>
);

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
    flexShrink: 0,
  },
  outline: {
    borderWidth: 1,
    borderColor: modalTokens.border,
  },
  primary: {
    backgroundColor: modalTokens.ink,
  },
  disabled: {
    opacity: 0.4,
  },
  danger: {
    backgroundColor: modalTokens.danger,
  },
  inkText: {
    fontSize: 14,
    lineHeight: 20,
    color: modalTokens.ink,
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
    flexShrink: 0,
  },
  whiteText: {
    fontSize: 14,
    lineHeight: 20,
    color: modalTokens.white,
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
    flexShrink: 0,
  },
  dangerText: {
    fontSize: 14,
    lineHeight: 18,
    color: modalTokens.danger,
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
    flexShrink: 0,
  },
});
