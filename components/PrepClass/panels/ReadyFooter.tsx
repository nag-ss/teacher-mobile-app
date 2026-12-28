import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { markClassReady } from '@/store/prepStatusSlice';

type Props = {
  classId: string;
  chapterNumber?: number;
  lectureNumber?: number;
};

const ReadyFooter = ({ classId, chapterNumber, lectureNumber }: Props) => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();

  const onReady = () => {
    // API: mark the class as ready.
    dispatch(
      markClassReady({
        classId,
        chapterNumber,
        lectureNumber,
      }),
    );
    // `pop` goes back to the open class screen, so Back doesn't return here.
    navigation.navigate(
      'class-detail',
      { cardId: classId, tab: 'Plan' },
      { pop: true },
    );
  };

  return (
    <View style={styles.panel}>
      <Text style={styles.headerText}>Check the list, then tap when ready.</Text>
      <Pressable style={styles.button} onPress={onReady}>
        <Text style={styles.buttonLabel}>Ready for class</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    gap: 16,
  },
  headerText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  button: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#1F1E1C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonLabel: {
    fontSize: 16,
    lineHeight: 20,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
});

export default ReadyFooter;
