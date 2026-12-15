import React from 'react';
import { View, Text, StyleSheet, type ViewStyle } from 'react-native';

type Props = {
  message: string | null;
  /** Fixed toast width. When omitted, toast stretches edge-to-edge. */
  width?: number;
};

const Toast = ({ message, width }: Props) => {
  if (!message) return null;

  const sizeStyle: ViewStyle = width
    ? { width, right: undefined }
    : { right: 20 };

  return (
    <View style={[styles.toast, sizeStyle]} pointerEvents="none">
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: 20,
    bottom: 20,
    height: 52,
    backgroundColor: '#1F1E1C',
    borderRadius: 12,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  text: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
    includeFontPadding: false,
  },
});

export default Toast;
