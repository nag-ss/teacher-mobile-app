import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, FlatList } from 'react-native';
import Toast from '@/components/Toast/Toast';
import { useToastMessage } from '@/components/Toast/useToastMessage';
import { LIVE_STUDENTS } from '@/demoData/liveMonitoringDemoData';

const COLUMNS = 6;
const GAP = 6;

const initials = (name: string) =>
  name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();

const StudentNameList = () => {
  const [filter, setFilter] = useState<'all' | 'absent'>('all');
  const { toastMessage, showToast } = useToastMessage();
  const [present, setPresent] = useState(
    () => new Set(LIVE_STUDENTS.students.filter((student) => student.present).map((student) => student.name)),
  );
  const presentCount = LIVE_STUDENTS.students.filter((student) => present.has(student.name)).length;
  const notYetCount = LIVE_STUDENTS.students.length - presentCount;
  const shown = LIVE_STUDENTS.students.filter((student) => filter === 'all' || !present.has(student.name));
  const rows = Array.from({ length: Math.ceil(shown.length / COLUMNS) }, (_, index) =>
    shown.slice(index * COLUMNS, index * COLUMNS + COLUMNS),
  );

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
      <View style={[styles.line, styles.toolbar]}>
        <Pressable
          onPress={() => setFilter('all')}
          style={[styles.filter, styles.allFilter, filter === 'all' && styles.filterOn]}
        >
          <Text style={[styles.text, styles.semi, filter === 'all' && styles.filterTextOn]}>
            {LIVE_STUDENTS.allLabel}
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setFilter('absent')}
          style={[styles.filter, styles.absentFilter, filter === 'absent' && styles.filterOn]}
        >
          <Text style={[styles.text, styles.semi, filter === 'absent' && styles.filterTextOn]}>
            {LIVE_STUDENTS.absentLabel}
          </Text>
        </Pressable>

        <View style={[styles.line, styles.legend]}>
          <View style={[styles.line, styles.legendItem]}>
            <View style={[styles.legendDot, styles.presentDot]} />
            <Text style={[styles.text, styles.regular]}>{LIVE_STUDENTS.presentLabel}</Text>
            <Text style={[styles.text, styles.bold]}>{presentCount}</Text>
          </View>
          <View style={[styles.line, styles.legendItem]}>
            <View style={[styles.legendDot, styles.notYetDot]} />
            <Text style={[styles.text, styles.regular]}>{LIVE_STUDENTS.notYetLabel}</Text>
            <Text style={[styles.text, styles.bold]}>{notYetCount}</Text>
          </View>
        </View>
      </View>

      <FlatList
        style={styles.list}
        contentContainerStyle={styles.grid}
        data={rows}
        keyExtractor={(row) => row[0].name}
        showsVerticalScrollIndicator={false}
        renderItem={({ item: row }) => (
          <View style={[styles.row, row.length === COLUMNS && styles.rowFull]}>
            {row.map((student) => {
              const isPresent = present.has(student.name);
              return (
                <Pressable
                  key={student.name}
                  onPress={() => {
                    if (isPresent) return;
                    markPresent(student.name);
                    showToast(`${student.name} ${LIVE_STUDENTS.markedPresent}`);
                  }}
                  style={styles.chip}
                >
                  <View style={[styles.avatar, isPresent ? styles.avatarPresent : styles.avatarAbsent]}>
                    <Text style={[styles.small, styles.initials, isPresent ? styles.presentText : styles.absentText]}>
                      {initials(student.name)}
                    </Text>
                  </View>
                  <Text style={[styles.text, styles.semi, styles.name]} numberOfLines={1}>
                    {student.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}
      />

      <Text style={[styles.small, styles.footer]}>{LIVE_STUDENTS.footer}</Text>
      <Toast message={toastMessage} />
    </View>
  );
};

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
  semi: {
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  regular: {
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
  },
  bold: {
    color: '#1F1E1C',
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
  list: {
    flex: 1,
  },
  grid: {
    gap: GAP,
  },
  row: {
    flexDirection: 'row',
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarPresent: {
    backgroundColor: '#E8F0FC',
  },
  avatarAbsent: {
    backgroundColor: '#FBF2DF',
  },
  initials: {
    fontFamily: 'Inter_700Bold',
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
    fontFamily: 'Inter_400Regular',
  },
});

export default StudentNameList;
