import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import {
  LIVE_ATTENDANCE,
  LIVE_EMPTY_DETAIL,
  liveAttendanceFill,
} from '@/demoData/liveMonitoringDemoData';

type LiveDetailBoxProps = {
  selectedTitle: string | null;
};

const LiveDetailBox = ({ selectedTitle }: LiveDetailBoxProps) => {
  const showAttendance = selectedTitle === LIVE_ATTENDANCE.title;

  return (
    <View style={styles.box}>
      {showAttendance ? <AttendanceDetail /> : <EmptyDetail />}
    </View>
  );
};

const DetailHeader = ({ title, meta }: { title: string; meta: string }) => (
  <View style={styles.header}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.headerMeta}>{meta}</Text>
  </View>
);

const EmptyDetail = () => (
  <>
    <DetailHeader title={LIVE_EMPTY_DETAIL.title} meta={LIVE_EMPTY_DETAIL.started} />
    <View style={styles.emptyCard}>
      <Text style={styles.emptyTitle}>{LIVE_EMPTY_DETAIL.emptyTitle}</Text>
      <Text style={styles.emptyBody}>{LIVE_EMPTY_DETAIL.emptyBody}</Text>
    </View>
  </>
);

const AttendanceDetail = () => (
  <>
    <DetailHeader title={LIVE_ATTENDANCE.title} meta={LIVE_ATTENDANCE.openUntil} />
    <View style={styles.attendance}>
      <View style={styles.countBlock}>
        <View style={styles.countRow}>
          <Text style={styles.count}>{LIVE_ATTENDANCE.present}</Text>
          <Text style={styles.countLabel}>of {LIVE_ATTENDANCE.total} present</Text>
        </View>
        <View style={styles.track}>
          <View style={[styles.fill, { width: liveAttendanceFill }]} />
        </View>
      </View>
      <Text style={styles.hint}>{LIVE_ATTENDANCE.hint}</Text>
      <View style={styles.filterRow}>
        <View style={styles.status}>
          <View style={styles.dot} />
          <Text style={styles.statusText} numberOfLines={1}>
            {LIVE_ATTENDANCE.status}
          </Text>
        </View>
        <View style={styles.everyone}>
          <Text style={styles.everyoneText}>{LIVE_ATTENDANCE.everyone}</Text>
          <View style={styles.everyoneArrow}>
            <SvgLoader
              svgFilePath="rightChevron"
              width={16}
              height={16}
              color="#1F1E1C"
            />
          </View>
        </View>
      </View>
      <View style={styles.chips}>
        {LIVE_ATTENDANCE.students.map((name) => (
          <View key={name} style={styles.chip}>
            <View style={styles.dot} />
            <Text style={styles.chipText}>{name}</Text>
          </View>
        ))}
      </View>
    </View>
  </>
);

const styles = StyleSheet.create({
  box: {
    flex: 472,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    paddingTop: 28,
  },
  header: {
    height: 32,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_600SemiBold',
    includeFontPadding: false,
  },
  headerMeta: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  emptyCard: {
    width: 431,
    height: 128,
    backgroundColor: '#F6F5F1',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  emptyBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  attendance: {
    gap: 12,
  },
  countBlock: {
    marginTop: 8,
    gap: 8,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  count: {
    fontSize: 32,
    lineHeight: 32,
    color: '#1F1E1C',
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
  track: {
    width: 431,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E6E4DE',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: '#1F1E1C',
  },
  hint: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  filterRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  status: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D69A1E',
  },
  statusText: {
    flexShrink: 1,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.6,
    color: '#8A8880',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  everyone: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  everyoneText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  everyoneArrow: {
    marginTop: 2,
  },
  chips: {
    marginTop: 4,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    height: 44,
    paddingHorizontal: 12,
    borderRadius: 22,
    backgroundColor: '#FBF2DF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  chipText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#87590A',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});

export default LiveDetailBox;
