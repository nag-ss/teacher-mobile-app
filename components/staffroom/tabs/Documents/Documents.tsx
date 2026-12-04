import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';

const FILTERS = [
  { label: 'All', width: 48, active: true },
  { label: 'Generated', width: 102, active: false },
  { label: 'Uploaded', width: 96, active: false },
] as const;

const Documents = () => (
  <View style={styles.panel}>
    <View style={styles.header}>
      <View style={[styles.chip, styles.chipIdle, styles.chapterBox]}>
        <Text style={styles.chipText}>All chapters</Text>
        <SvgLoader
          svgFilePath="classDetailDownArrow"
          width={20}
          height={20}
          color="#1F1E1C"
        />
      </View>
      <View style={styles.filters}>
        {FILTERS.map((filter) => (
          <View
            key={filter.label}
            style={[
              styles.chip,
              { width: filter.width },
              filter.active ? styles.chipActive : styles.chipIdle,
            ]}
          >
            <Text
              style={[styles.chipText, filter.active && styles.chipTextActive]}
            >
              {filter.label}
            </Text>
          </View>
        ))}
      </View>
      <Text style={styles.metaText}>7 documents · newest first</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  panel: {
    flex: 1,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    padding: 20,
  },
  header: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  chapterBox: {
    width: 140,
    flexDirection: 'row',
    gap: 4,
    paddingHorizontal: 12,
  },
  filters: {
    flexDirection: 'row',
    gap: 4,
  },
  chip: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipIdle: {
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  chipActive: {
    backgroundColor: '#1F1E1C',
  },
  chipText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  metaText: {
    height: 20,
    marginLeft: 'auto',
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});

export default Documents;
