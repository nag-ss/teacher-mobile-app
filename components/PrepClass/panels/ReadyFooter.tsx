import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { PREP_CLASS_READY_FOOTER } from '@/demoData/prepClassDemoData';

const ReadyFooter = () => (
  <View style={styles.panel}>
    <Text style={styles.headerText}>
      {PREP_CLASS_READY_FOOTER.helperText}
    </Text>
    <Pressable style={styles.button}>
      <Text style={styles.buttonLabel}>
        {PREP_CLASS_READY_FOOTER.buttonLabel}
      </Text>
    </Pressable>
  </View>
);

const styles = StyleSheet.create({
  panel: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    gap: 16,
  },
  headerText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  button: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#1F1E1C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonLabel: {
    fontSize: 16,
    lineHeight: 20,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
});

export default ReadyFooter;
