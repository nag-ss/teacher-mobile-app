import React from 'react';
import { View, Text, Pressable, FlatList, StyleSheet } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { ANALYTICS_WHO_NEEDS_ME } from '@/demoData/analyticsDemoData';

const ROW_HEIGHT = 64;
const VISIBLE_ROWS = 5;

const WhoNeedsMeCard = () => {
  const { label, action, count, countLabel, footer, students } =
    ANALYTICS_WHO_NEEDS_ME;

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.header}>
          <Text style={styles.label}>{label}</Text>
          <Pressable style={styles.seeAll}>
            <Text style={styles.action}>{action}</Text>
            <SvgLoader
              svgFilePath="rightChevron"
              width={16}
              height={16}
              color="#1F1E1C"
            />
          </Pressable>
        </View>

        <View style={styles.countRow}>
          <Text style={styles.count}>{count}</Text>
          <Text style={styles.countLabel}>{countLabel}</Text>
        </View>

        <FlatList
          style={styles.list}
          data={students}
          keyExtractor={(item) => item.name}
          showsVerticalScrollIndicator={false}
          getItemLayout={(_data, index) => ({
            length: ROW_HEIGHT,
            offset: index * ROW_HEIGHT,
            index,
          })}
          renderItem={({ item }) => {
            const alert = Number(item.score) < 5;

            return (
              <Pressable style={styles.row}>
                <View
                  style={[
                    styles.dot,
                    { backgroundColor: alert ? '#D69A1E' : '#B5B2AA' },
                  ]}
                />
                <View style={styles.rowText}>
                  <Text style={styles.name} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.muted} numberOfLines={1}>
                    {item.meta}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.trend,
                    { color: alert ? '#D69A1E' : '#B5B2AA' },
                  ]}
                >
                  {item.trend === 'down' ? '↓' : '→'}
                </Text>
                <Text style={[styles.score, alert && styles.scoreAlert]}>
                  {item.score}
                </Text>
                <SvgLoader
                  svgFilePath="rightChevron"
                  width={16}
                  height={16}
                  color="#8A8880"
                />
              </Pressable>
            );
          }}
        />
      </View>

      <Text style={styles.muted}>{footer}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 384,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    justifyContent: 'space-between',
  },
  top: {
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  action: {
    fontSize: 14,
    lineHeight: 16,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  count: {
    fontSize: 40,
    lineHeight: 48,
    color: '#87590A',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  countLabel: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  list: {
    maxHeight: ROW_HEIGHT * VISIBLE_ROWS,
  },
  row: {
    height: ROW_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E2DC',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  rowText: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  name: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  muted: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  trend: {
    width: 16,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  score: {
    width: 32,
    textAlign: 'right',
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
  },
  scoreAlert: {
    color: '#87590A',
  },
});

export default WhoNeedsMeCard;
