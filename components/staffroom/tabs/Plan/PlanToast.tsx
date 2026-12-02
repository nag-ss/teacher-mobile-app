import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  message: string | null;
};

const PlanToast = ({ message }: Props) => {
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
    right: 20,
    bottom: 20,
    height: 52,
    backgroundColor: '#1F1E1C',
    borderRadius: 12,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});

export default PlanToast;
