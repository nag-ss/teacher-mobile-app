import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import ClassDetailHeader from '@/components/staffroom/ClassDetailHeader';
import {
  DEMO_STAFF_ROOM_CARDS,
  type StaffRoomCardDemo,
} from '@/demoData/staffRoomDemoData';

const PrepClass = () => {
  const route = useRoute<any>();
  const [selectedClass, setSelectedClass] = useState<StaffRoomCardDemo>(
    () =>
      DEMO_STAFF_ROOM_CARDS.find((c) => c.id === route.params?.classId) ||
      DEMO_STAFF_ROOM_CARDS[0],
  );

  return (
    <View style={styles.screen}>
      <ClassDetailHeader
        selected={selectedClass}
        onSelect={setSelectedClass}
      />

      <View style={styles.content}>
        <View style={styles.leftBox} />
        <View style={styles.rightCol}>
          <View style={styles.rightTop} />
          <View style={styles.rightBottom} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E4E2DC',
    padding: 24,
  },
  content: {
    flex: 1,
    minHeight: 0,
    flexDirection: 'row',
    gap: 16,
    marginTop: 20,
  },
  // 676 × 655
  leftBox: {
    flex: 676,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
  rightCol: {
    flex: 472,
    minWidth: 0,
    minHeight: 0,
    gap: 16,
  },
  // 472 × 503
  rightTop: {
    flex: 503,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
  // 472 × 136
  rightBottom: {
    flex: 136,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
});

export default PrepClass;
