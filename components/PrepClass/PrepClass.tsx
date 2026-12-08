import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import ClassDetailHeader from '@/components/staffroom/ClassDetailHeader';
import TheClass from '@/components/PrepClass/panels/TheClass';
import ReadyFooter from '@/components/PrepClass/panels/ReadyFooter';
import { type StaffRoomCardDemo } from '@/demoData/staffRoomDemoData';

const PrepClass = () => {
  const route = useRoute<any>();
  const cards = useSelector(
    (state: any) => state.prepStatus.cards as StaffRoomCardDemo[],
  );
  const [selectedClassId, setSelectedClassId] = useState(
    () => route.params?.classId || cards[0]?.id,
  );

  useEffect(() => {
    if (route.params?.classId) {
      setSelectedClassId(route.params.classId);
    }
  }, [route.params?.classId]);

  const selectedClass =
    cards.find((card) => card.id === selectedClassId) || cards[0];

  if (!selectedClass) return null;

  return (
    <View style={styles.screen}>
      <ClassDetailHeader
        selected={selectedClass}
        onSelect={(card) => setSelectedClassId(card.id)}
      />

      <View style={styles.content}>
        <TheClass />
        <View style={styles.rightCol}>
          <View style={styles.rightTop} />
          <ReadyFooter
            classId={selectedClass.id}
            chapterNumber={route.params?.chapterNumber}
            lectureNumber={route.params?.lectureNumber}
          />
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
  },
  rightCol: {
    flex: 472,
    minWidth: 0,
    minHeight: 0,
    gap: 16,
  },
  rightTop: {
    flex: 1,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
});

export default PrepClass;
