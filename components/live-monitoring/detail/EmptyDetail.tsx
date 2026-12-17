import { View, Text } from 'react-native';
import { LIVE_EMPTY_DETAIL } from '@/demoData/liveMonitoringDemoData';
import { DetailHeader, styles } from '@/components/live-monitoring/detail/shared';

const EmptyDetail = () => (
  <>
    <DetailHeader title={LIVE_EMPTY_DETAIL.title} meta={LIVE_EMPTY_DETAIL.started} />
    <View style={styles.emptyCard}>
      <Text style={styles.emptyTitle}>{LIVE_EMPTY_DETAIL.emptyTitle}</Text>
      <Text style={styles.hint}>{LIVE_EMPTY_DETAIL.emptyBody}</Text>
    </View>
  </>
);

export default EmptyDetail;
