import { View, Text, Pressable } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { LIVE_ATTENDANCE, liveAttendanceFill } from '@/demoData/liveMonitoringDemoData';
import { DetailHeader, styles } from '@/components/live-monitoring/detail/shared';

const AttendanceDetail = ({ onEveryone }: { onEveryone?: () => void }) => (
  <View style={styles.detailColumn}>
    <DetailHeader title={LIVE_ATTENDANCE.title} meta={LIVE_ATTENDANCE.openUntil} />
    <View style={styles.stack}>
      <View style={styles.countBlock}>
        <View style={styles.countRow}>
          <Text style={styles.count}>{LIVE_ATTENDANCE.present}</Text>
          <Text style={styles.hint}>{LIVE_ATTENDANCE.ofPresent}</Text>
        </View>
        <View style={styles.track}>
          <View style={[styles.fill, { width: liveAttendanceFill }]} />
        </View>
      </View>
      <Text style={styles.hint}>{LIVE_ATTENDANCE.hint}</Text>
      <View style={[styles.line, styles.filterRow]}>
        <View style={[styles.grow, styles.status]}>
          <View style={styles.dot} />
          <Text style={styles.statusText} numberOfLines={1}>
            {LIVE_ATTENDANCE.status}
          </Text>
        </View>
        <Pressable style={styles.everyone} onPress={onEveryone}>
          <Text style={styles.everyoneText}>{LIVE_ATTENDANCE.everyone}</Text>
          <SvgLoader
            style={styles.everyoneArrow}
            svgFilePath="rightChevron"
            width={16}
            height={16}
            color="#1F1E1C"
          />
        </Pressable>
      </View>
      <View style={styles.chips}>
        {LIVE_ATTENDANCE.students.map((name) => (
          <View key={name} style={styles.chip}>
            <View style={styles.dot} />
            <Text style={[styles.hint, styles.scoreLow]}>{name}</Text>
          </View>
        ))}
      </View>
    </View>
  </View>
);

export default AttendanceDetail;
