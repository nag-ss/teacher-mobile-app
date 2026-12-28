import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';
import SvgLoader from '@/utils/SvgLoader';
import { type PrepLecture } from '@/store/prepClassSlice';
import { markClassReady, selectLecture } from '@/store/prepStatusSlice';

const ReadyFooter = ({ classId, chapterNumber, lectureNumber }: PrepLecture) => {
  const dispatch = useDispatch();
  const lecture = useSelector(
    selectLecture(classId, chapterNumber, lectureNumber),
  );
  const isPreped = lecture?.status === 'preped';

  const onReady = () => {
    // API: mark the class as ready.
    dispatch(
      markClassReady({
        classId,
        chapterNumber,
        lectureNumber,
        preppedAt: new Date().toISOString(),
      }),
    );
  };

  if (isPreped) {
    return (
      <View style={styles.panel}>
        <View style={[styles.button, styles.buttonPreped]}>
          <SvgLoader
            svgFilePath="liveCorrect"
            width={14}
            height={11}
            color="#2F6FED"
          />
          <Text style={[styles.buttonLabel, styles.buttonLabelPreped]}>
            {lecture.preppedAt
              ? `Prepped at ${moment(lecture.preppedAt).format('H:mm')}`
              : 'Prepped'}
          </Text>
        </View>
      </View>
    );
  }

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
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPreped: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  buttonLabel: {
    fontSize: 16,
    lineHeight: 20,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  buttonLabelPreped: {
    color: '#1F1E1C',
  },
});

export default ReadyFooter;
