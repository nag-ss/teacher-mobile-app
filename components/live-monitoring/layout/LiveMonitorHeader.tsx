import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import moment from 'moment';
import SvgLoader from '@/utils/SvgLoader';
import { getGradeChip } from '@/utils/grade';
import { LIVE_TIME_LEFT } from '@/demoData/liveMonitoringDemoData';
import EndClassModal from '@/components/live-monitoring/modals/EndClassModal';
import ReflectModal from '@/components/live-monitoring/modals/ReflectModal';

const TIME_FMT = 'HH:mm:ss';

const normalizeTime = (time?: string) => (time ? String(time).split('.')[0] : '');

const formatClock = (value?: string) => {
  if (!value) return '';
  const parsed = moment(normalizeTime(value), TIME_FMT);
  return parsed.isValid() ? parsed.format('h:mm') : '';
};

const formatTimeRange = (start?: string, end?: string) => {
  const startLabel = formatClock(start);
  const endLabel = formatClock(end);
  if (startLabel && endLabel) return `${startLabel} – ${endLabel}`;
  return startLabel || endLabel;
};

const LiveMonitorHeader = ({
  onStudents,
  showBack,
  onBack,
  title: titleOverride,
  pill: pillOverride,
  subtitle: subtitleOverride,
}: {
  onStudents: () => void;
  showBack: boolean;
  onBack: () => void;
  title?: string;
  pill?: string;
  subtitle?: string;
}) => {
  const route = useRoute<any>();
  const reduxLiveClass = useSelector((state: any) => state.classes.liveClass);
  const liveClass = route.params?.liveClass || reduxLiveClass;
  const [endClassOpen, setEndClassOpen] = useState(false);
  const [reflectOpen, setReflectOpen] = useState(false);
  const [endedAt, setEndedAt] = useState('');

  const details = liveClass?.class_details?.[0];
  const topic = details?.topic || details?.Topic || '';
  const subject = liveClass?.subject_name || '';
  const title = subject || topic || 'Class';
  const gradeChip = getGradeChip(liveClass);
  const pill = topic && topic !== title ? topic : gradeChip;
  const subtitle = [
    gradeChip,
    subject,
    formatTimeRange(liveClass?.start_time, liveClass?.end_time),
  ]
    .filter(Boolean)
    .join(' · ');

  const endClass = () => {
    setEndClassOpen(false);
    setEndedAt(moment().format('h:mm'));
  };

  return (
    <View style={styles.header}>
      {showBack ? (
        <Pressable style={styles.backBtn} onPress={onBack}>
          <SvgLoader svgFilePath="classDetailBackArrow" width={22} height={22} color="#1F1E1C" />
        </Pressable>
      ) : null}
      <View style={styles.titleBlock}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {titleOverride ?? title}
          </Text>
          {(pillOverride ?? pill) ? (
            <View style={styles.pill}>
              <Text style={styles.pillText} numberOfLines={1}>
                {pillOverride ?? pill}
              </Text>
            </View>
          ) : null}
        </View>
        {(subtitleOverride ?? subtitle) ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitleOverride ?? subtitle}
          </Text>
        ) : null}
      </View>

      <View style={styles.actions}>
        {endedAt ? (
          <>
            <View style={styles.endedPill}>
              <Text style={styles.endedText}>Ended {endedAt}</Text>
            </View>
            <Pressable
              onPress={() => setReflectOpen(true)}
              style={styles.reflectBtn}
            >
              <Text style={styles.reflectText}>Reflect</Text>
            </Pressable>
          </>
        ) : (
          <>
            <View style={styles.liveGroup}>
              <View style={styles.livePill}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>LIVE</Text>
              </View>
              <Text style={styles.timeLeft}>{LIVE_TIME_LEFT}</Text>
            </View>

            {showBack ? null : (
              <Pressable onPress={onStudents} style={styles.studentsBtn}>
                <SvgLoader
                  svgFilePath="sidebarStudent360"
                  width={18}
                  height={18}
                  color="#1F1E1C"
                />
                <Text style={styles.studentsText}>Students</Text>
              </Pressable>
            )}

            <Pressable onPress={() => setEndClassOpen(true)} style={styles.endBtn}>
              <Text style={styles.endText} numberOfLines={1}>
                End class
              </Text>
            </Pressable>
          </>
        )}
      </View>
      <EndClassModal
        visible={endClassOpen}
        onCancel={() => setEndClassOpen(false)}
        onConfirm={endClass}
      />
      <ReflectModal
        visible={reflectOpen}
        onClose={() => setReflectOpen(false)}
      />
    </View>
  );
};

export default LiveMonitorHeader;

const styles = StyleSheet.create({
  header: {
    minHeight: 56,
    flexShrink: 0,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  backBtn: {
    width: 48,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  liveGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  livePill: {
    width: 73,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1F1E1C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  liveText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#FFFFFF',
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
  },
  timeLeft: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  studentsBtn: {
    width: 120,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6E3DC',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  studentsText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  endBtn: {
    width: 99,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7C4BC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  endText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#C4513E',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  endedPill: {
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#E8E6E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  endedText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#6F6C66',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  reflectBtn: {
    height: 48,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#1F1E1C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  reflectText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  titleBlock: {
    flex: 1,
    height: 48,
    justifyContent: 'center',
    gap: 2,
  },
  titleRow: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    flexShrink: 1,
    fontSize: 24,
    lineHeight: 32,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  pill: {
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: '#8A8880',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});
