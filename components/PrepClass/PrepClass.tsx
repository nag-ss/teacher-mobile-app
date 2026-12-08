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
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E4E2DC',
    padding: 24,
  },
});

export default PrepClass;
