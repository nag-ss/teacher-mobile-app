import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, FlatList } from 'react-native';
import Toast from '@/components/Toast/Toast';
import { useToastMessage } from '@/components/Toast/useToastMessage';
import {
  LIVE_NOTEBOOK_STUDENTS,
  LIVE_QUIZ_STUDENTS,
  LIVE_STUDENTS,
} from '@/demoData/liveMonitoringDemoData';
import StudentActivityPanel from '@/components/live-monitoring/students/StudentActivityPanel';

const COLUMNS = 6;
const GAP = 6;

const initials = (name: string) =>
  name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();

type Tone = 'high' | 'mid' | 'low';
type StudentListMode = 'names' | 'attendance' | 'marks' | 'notebooks';

const band = (score: number): Tone =>
  score >= 17 ? 'high' : score >= 10 ? 'mid' : 'low';
const notebookBand = (score: number): Tone =>
  score >= 8 ? 'high' : score >= 5 ? 'mid' : 'low';

const StudentNameList = ({ mode }: { mode: StudentListMode }) => {
  const namesOnly = mode === 'names';
  const marks = mode === 'marks';
  const notebooks = mode === 'notebooks';
  const attendanceWall = mode === 'attendance';
  const [filter, setFilter] = useState<'all' | 'narrow'>('all');
  const { toastMessage, showToast } = useToastMessage();
  const [present, setPresent] = useState(
    () =>
      new Set(
        LIVE_STUDENTS.students
          .filter((student) => student.present)
          .map((student) => student.name),
      ),
  );
  const [selected, setSelected] = useState<{ name: string; score: number } | null>(
    null,
  );

  const chips: {
    name: string;
    tone: Tone;
    score?: string;
    marks?: number;
  }[] = notebooks
    ? LIVE_NOTEBOOK_STUDENTS.students.map((student) => ({
        name: student.name,
        tone: notebookBand(student.score),
        score: `${student.score}/10`,
        marks: student.score,
      }))
    : marks
      ? LIVE_QUIZ_STUDENTS.students.map((student) => ({
          name: student.name,
          tone: band(student.score),
          score: `${student.score}/20`,
          marks: student.score,
        }))
      : LIVE_STUDENTS.students.map((student) => ({
          name: student.name,
          tone: (present.has(student.name) ? 'high' : 'low') as Tone,
        }));

  const shown = namesOnly
    ? chips
    : chips.filter((student) => filter === 'all' || student.tone === 'low');
  const rows = Array.from(
    { length: Math.ceil(shown.length / COLUMNS) },
    (_, index) => shown.slice(index * COLUMNS, index * COLUMNS + COLUMNS),
  );
  const counts = {
    high: chips.filter((student) => student.tone === 'high').length,
    mid: chips.filter((student) => student.tone === 'mid').length,
    low: chips.filter((student) => student.tone === 'low').length,
  };
  const scoreList = notebooks ? LIVE_NOTEBOOK_STUDENTS : LIVE_QUIZ_STUDENTS;
  const legend =
    marks || notebooks
      ? [
          { label: scoreList.highLabel, count: counts.high, dot: styles.presentDot },
          { label: scoreList.midLabel, count: counts.mid, dot: styles.midDot },
          { label: scoreList.lowLabel, count: counts.low, dot: styles.notYetDot },
        ]
      : attendanceWall
        ? [
            {
              label: LIVE_STUDENTS.presentLabel,
              count: counts.high,
              dot: styles.presentDot,
            },
            {
              label: LIVE_STUDENTS.notYetLabel,
              count: counts.low,
              dot: styles.notYetDot,
            },
          ]
        : [];

  const markPresent = (name: string) => {
    setPresent((current) => {
      if (current.has(name)) return current;
      const next = new Set(current);
      next.add(name);
      return next;
    });
  };

  return (
    <View style={styles.box}>
      {namesOnly ? null : (
        <View style={[styles.line, styles.toolbar]}>
          <Pressable
            onPress={() => setFilter('all')}
            style={[styles.filter, styles.allFilter, filter === 'all' && styles.filterOn]}
          >
            <Text
              style={[
                styles.text,
                styles.ink,
                styles.semi,
                filter === 'all' && styles.filterTextOn,
              ]}
            >
              {LIVE_STUDENTS.allLabel}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setFilter('narrow')}
            style={[
              styles.filter,
              styles.absentFilter,
              filter === 'narrow' && styles.filterOn,
            ]}
          >
            <Text
              style={[
                styles.text,
                styles.ink,
                styles.semi,
                filter === 'narrow' && styles.filterTextOn,
              ]}
            >
              {notebooks
                ? LIVE_NOTEBOOK_STUDENTS.helpLabel
                : marks
                  ? LIVE_QUIZ_STUDENTS.helpLabel
                  : LIVE_STUDENTS.absentLabel}
            </Text>
          </Pressable>

          <View style={[styles.line, styles.legend]}>
            {legend.map((item) => (
              <View key={item.label} style={[styles.line, styles.legendItem]}>
                <View style={[styles.legendDot, item.dot]} />
                <Text style={[styles.text, styles.muted, styles.regular]}>
                  {item.label}
                </Text>
                <Text style={[styles.text, styles.ink, styles.heavy, styles.legendCount]}>
                  {item.count}
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}

      <FlatList
        style={styles.list}
        contentContainerStyle={styles.grid}
        data={rows}
        keyExtractor={(row) => row[0].name}
        showsVerticalScrollIndicator={false}
        renderItem={({ item: row }) => (
          <View
            style={[styles.line, styles.row, row.length === COLUMNS && styles.rowFull]}
          >
            {row.map((student) => {
              const tone = namesOnly
                ? { text: styles.ink, avatar: styles.avatarNeutral }
                : {
                    high: { text: styles.presentText, avatar: styles.avatarPresent },
                    mid: { text: styles.muted, avatar: styles.avatarMid },
                    low: { text: styles.absentText, avatar: styles.avatarAbsent },
                  }[student.tone];

              if (namesOnly) {
                return (
                  <View key={student.name} style={[styles.line, styles.chip]}>
                    <View style={[styles.avatar, tone.avatar]}>
                      <Text style={[styles.small, styles.heavy, tone.text]}>
                        {initials(student.name)}
                      </Text>
                    </View>
                    <Text
                      style={[styles.text, styles.ink, styles.semi, styles.name]}
                      numberOfLines={1}
                    >
                      {student.name}
                    </Text>
                  </View>
                );
              }

              return (
                <Pressable
                  key={student.name}
                  onPress={() => {
                    if ((notebooks || marks) && student.marks != null) {
                      setSelected({ name: student.name, score: student.marks });
                      return;
                    }
                    if (student.tone === 'high') return;
                    markPresent(student.name);
                    showToast(`${student.name} ${LIVE_STUDENTS.markedPresent}`);
                  }}
                  style={[styles.line, styles.chip]}
                >
                  <View style={[styles.avatar, tone.avatar]}>
                    <Text style={[styles.small, styles.heavy, tone.text]}>
                      {initials(student.name)}
                    </Text>
                  </View>
                  <Text
                    style={[styles.text, styles.ink, styles.semi, styles.name]}
                    numberOfLines={1}
                  >
                    {student.name}
                  </Text>
                  {student.score ? (
                    <Text style={[styles.text, styles.heavy, tone.text]}>
                      {student.score}
                    </Text>
                  ) : null}
                </Pressable>
              );
            })}
          </View>
        )}
      />

      {namesOnly ? null : (
        <Text style={[styles.small, styles.regular, styles.footer]}>
          {notebooks
            ? LIVE_NOTEBOOK_STUDENTS.footer
            : marks
              ? LIVE_QUIZ_STUDENTS.footer
              : LIVE_STUDENTS.footer}
        </Text>
      )}
      {attendanceWall ? <Toast message={toastMessage} /> : null}
      {marks || notebooks ? (
        <StudentActivityPanel
          mode={notebooks ? 'notebook' : 'quiz'}
          student={selected}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </View>
  );
};

export default StudentNameList;

const styles = StyleSheet.create({
  box: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
  },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toolbar: {
    gap: 8,
    marginBottom: 20,
  },
  filter: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E6E4DE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  allFilter: {
    width: 48,
  },
  absentFilter: {
    width: 110,
  },
  filterOn: {
    backgroundColor: '#1F1E1C',
    borderColor: '#1F1E1C',
  },
  filterTextOn: {
    color: '#FFFFFF',
  },
  legend: {
    marginLeft: 'auto',
    gap: 24,
  },
  legendItem: {
    gap: 6,
  },
  legendCount: {
    marginLeft: 6,
  },
  text: {
    fontSize: 14,
    lineHeight: 18,
    includeFontPadding: false,
  },
  small: {
    fontSize: 12,
    lineHeight: 16,
    includeFontPadding: false,
  },
  ink: {
    color: '#1F1E1C',
  },
  muted: {
    color: '#6F6C66',
  },
  semi: {
    fontFamily: 'Inter_600SemiBold',
  },
  regular: {
    fontFamily: 'Inter_400Regular',
  },
  heavy: {
    fontFamily: 'Inter_700Bold',
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  presentDot: {
    backgroundColor: '#1E4FA6',
  },
  notYetDot: {
    backgroundColor: '#D69A1E',
  },
  midDot: {
    backgroundColor: '#8A8880',
  },
  list: {
    flex: 1,
  },
  grid: {
    gap: GAP,
  },
  row: {
    gap: GAP,
  },
  rowFull: {
    width: '100%',
    justifyContent: 'space-between',
  },
  chip: {
    width: 180,
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6E4DE',
    paddingHorizontal: 10,
    gap: 12,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarNeutral: {
    backgroundColor: '#F1EFEA',
  },
  avatarPresent: {
    backgroundColor: '#E8F0FC',
  },
  avatarAbsent: {
    backgroundColor: '#FBF2DF',
  },
  avatarMid: {
    backgroundColor: '#F1EFEA',
  },
  presentText: {
    color: '#1E4FA6',
  },
  absentText: {
    color: '#87590A',
  },
  name: {
    flex: 1,
  },
  footer: {
    marginTop: 12,
    color: '#8A8880',
  },
});
