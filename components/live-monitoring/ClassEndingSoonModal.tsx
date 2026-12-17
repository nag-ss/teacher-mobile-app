import React, { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import SvgLoader from '@/utils/SvgLoader';
import { clearJoinedClass } from '@/store/liveMonitoringSlice';
import { LIVE_CLASS_ENDING } from '@/demoData/liveMonitoringDemoData';

const TIME_FMT = 'HH:mm:ss';
const FIVE_MINUTES = 5 * 60;

const secondsUntilEnd = (endTime?: string) => {
  if (!endTime) return null;
  const parsed = moment(String(endTime).split('.')[0], TIME_FMT);
  if (!parsed.isValid()) return null;
  const end = moment().set({
    hour: parsed.hour(),
    minute: parsed.minute(),
    second: parsed.second(),
    millisecond: 0,
  });
  return end.diff(moment(), 'seconds');
};

const ClassEndingSoonModal = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch<any>();
  const route = useRoute<any>();
  const reduxLiveClass = useSelector((state: any) => state.classes.liveClass);
  const endTime = (route.params?.liveClass || reduxLiveClass)?.end_time as string | undefined;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let shown = false;
    const tick = () => {
      const seconds = secondsUntilEnd(endTime);
      if (shown || seconds == null || seconds <= 0 || seconds > FIVE_MINUTES) return;
      shown = true;
      setVisible(true);
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [endTime]);

  const endClass = () => {
    setVisible(false);
    dispatch(clearJoinedClass());
    navigation.navigate('Home');
  };

  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      statusBarTranslucent
      presentationStyle="overFullScreen"
      onRequestClose={() => setVisible(false)}
    >
      <View style={styles.overlay}>
        <View style={styles.box}>
          <View style={styles.header}>
            <View style={styles.titleBlock}>
              <Text style={styles.title}>{LIVE_CLASS_ENDING.title}</Text>
              <Text style={styles.meta}>{LIVE_CLASS_ENDING.meta}</Text>
            </View>
            <Pressable style={styles.close} onPress={() => setVisible(false)} hitSlop={8}>
              <SvgLoader svgFilePath="timelinePopupClose" width={16} height={16} color="#6F6C66" />
            </Pressable>
          </View>

          <View style={styles.options}>
            {LIVE_CLASS_ENDING.options.map((option) => (
              <View key={option.label} style={styles.option}>
                <Text style={styles.optionLabel}>{option.label}</Text>
                <Text style={styles.optionUntil}>{option.until}</Text>
              </View>
            ))}
          </View>

          <View style={styles.footer}>
            <View style={styles.divider} />
            <Pressable style={styles.endBtn} onPress={endClass}>
              <Text style={styles.endText}>{LIVE_CLASS_ENDING.endLabel}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(26, 26, 26, 0.45)',
  },
  box: {
    width: 560,
    height: 420,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    paddingTop: 24,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  titleBlock: {
    flex: 1,
    gap: 12,
  },
  title: {
    height: 28,
    fontSize: 20,
    lineHeight: 28,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  meta: {
    height: 16,
    fontSize: 14,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  close: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  options: {
    marginTop: 20,
    gap: 12,
  },
  option: {
    height: 60,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E6E4DE',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  optionLabel: {
    flexShrink: 1,
    fontSize: 16,
    lineHeight: 22,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  optionUntil: {
    fontSize: 14,
    lineHeight: 18,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  footer: {
    marginTop: 'auto',
  },
  divider: {
    height: 1,
    marginHorizontal: -24,
    backgroundColor: '#E6E4DE',
  },
  endBtn: {
    alignSelf: 'flex-end',
    width: 99,
    height: 48,
    marginTop: 16,
    marginBottom: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E6E4DE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  endText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#C4513E',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
});

export default ClassEndingSoonModal;
