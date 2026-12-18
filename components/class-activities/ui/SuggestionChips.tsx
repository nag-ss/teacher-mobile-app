import { Pressable, StyleSheet, Text, View } from 'react-native';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

type SuggestionChipsProps = {
  labels: readonly string[];
  onSelect: (label: string) => void;
};

const SuggestionChips = ({ labels, onSelect }: SuggestionChipsProps) => (
  <View style={styles.chips}>
    {labels.map((label) => (
      <Pressable key={label} style={styles.chip} onPress={() => onSelect(label)}>
        <Text style={styles.chipText}>{label}</Text>
      </Pressable>
    ))}
  </View>
);

export default SuggestionChips;

const styles = StyleSheet.create({
  chips: {
    marginTop: 12,
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: '#F5F4F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipText: {
    fontSize: 14,
    lineHeight: 20,
    color: modalTokens.ink,
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});
