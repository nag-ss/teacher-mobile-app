import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  message: string | null;
};

const Toast = ({ message }: Props) => {
  if (!message) return null;

  return (
    <View style={styles.toast} pointerEvents="none">
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: 20,
    bottom: 20,
    width: 440,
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
