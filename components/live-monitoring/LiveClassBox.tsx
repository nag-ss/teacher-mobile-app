import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import {
  LIVE_ATTENDANCE,
  LIVE_CLASS_ADD_ROW,
  LIVE_CLASS_HEADER,
  LIVE_CLASS_ROWS,
  liveAttendanceFill,
} from '@/demoData/liveMonitoringDemoData';

type LiveClassBoxProps = {
  selectedTitle: string | null;
  onSelect: (title: string) => void;
};

const LiveClassBox = ({ selectedTitle, onSelect }: LiveClassBoxProps) => {
  const [attendanceSent, setAttendanceSent] = useState(false);

  return (
    <View style={styles.panel}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{LIVE_CLASS_HEADER.title}</Text>
        <Text style={styles.headerMeta}>{LIVE_CLASS_HEADER.meta}</Text>
      </View>

      {LIVE_CLASS_ROWS.map((row) => {
        const tone = row.tone ?? 'light';
        const selected = selectedTitle === row.title;
        const attendanceSentRow = row.title === LIVE_ATTENDANCE.title && attendanceSent;
        const attendanceOpen = attendanceSentRow && selected;
        return (
          <Pressable
            key={row.title}
            onPress={() => onSelect(row.title)}
            style={[styles.card, selected && styles.cardSelected]}
          >
            <View
              style={[
                styles.iconBox,
                tone === 'dark' && styles.iconBoxDark,
                tone === 'outline' && styles.iconBoxOutline,
              ]}
            >
              <SvgLoader
                svgFilePath={row.icon}
                width={20}
                height={20}
                color={tone === 'dark' ? '#FFFFFF' : '#4A4844'}
              />
            </View>

            <View style={styles.rowTextCol}>
              <Text style={styles.rowTitle}>{row.title}</Text>
              {attendanceOpen ? (
                <View style={styles.presentRow}>
                  <Text style={styles.rowMeta}>
                    {LIVE_ATTENDANCE.present} of {LIVE_ATTENDANCE.total} present ·
                  </Text>
                  <View style={styles.track}>
                    <View style={[styles.fill, { width: liveAttendanceFill }]} />
                  </View>
                </View>
              ) : attendanceSentRow ? (
                <Text style={styles.rowMeta}>{LIVE_ATTENDANCE.countedMeta}</Text>
              ) : (
                <Text style={styles.rowMeta}>{row.meta}</Text>
              )}
            </View>

            {row.action === 'sections' ? (
              <View style={styles.sections}>
                <Text style={styles.sectionsText}>{row.trailing}</Text>
                <SvgLoader
                  svgFilePath="rightChevron"
                  width={16}
                  height={16}
                  color="#6F6C66"
                />
              </View>
            ) : attendanceOpen ? (
              <Pressable style={styles.openButton}>
                <View style={styles.openDot} />
                <Text style={styles.openButtonText}>Open</Text>
              </Pressable>
            ) : attendanceSentRow ? (
              <Text style={styles.countText}>
                {LIVE_ATTENDANCE.countedByTask} of {LIVE_ATTENDANCE.total}
              </Text>
            ) : (
              <Pressable
                style={styles.rowButton}
                onPress={() => {
                  if (row.title === LIVE_ATTENDANCE.title) setAttendanceSent(true);
                }}
              >
                <Text style={styles.rowButtonText}>Send</Text>
              </Pressable>
            )}
          </Pressable>
        );
      })}

      <View style={styles.dashedBox}>
        <SvgLoader svgFilePath="plus" width={16} height={16} color="#4A4844" />
        <Text style={styles.addTitle}>{LIVE_CLASS_ADD_ROW.title}</Text>
        <Text style={styles.addHint}>{LIVE_CLASS_ADD_ROW.hint}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    flex: 676,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    paddingTop: 28,
    gap: 6,
  },
  header: {
    height: 32,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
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
  card: {
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cardSelected: {
    backgroundColor: '#F6F5F1',
    borderWidth: 2,
    borderColor: '#1F1E1C',
  },
  dashedBox: {
    height: 48,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderStyle: 'dashed',
    borderRadius: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addTitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4A4844',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  addHint: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxDark: {
    backgroundColor: '#1F1E1C',
  },
  iconBoxOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  presentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  track: {
    width: 120,
    height: 6,
    borderRadius: 4,
    backgroundColor: '#E6E4DE',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: '#1F1E1C',
  },
  openButton: {
    width: 64,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#1F1E1C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  openButtonText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  openDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
  },
  rowButton: {
    width: 88,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#1F1E1C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  rowButtonText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  rowTextCol: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  rowTitle: {
    height: 24,
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  sections: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 0,
    gap: 4,
  },
  sectionsText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  rowMeta: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});

export default LiveClassBox;
