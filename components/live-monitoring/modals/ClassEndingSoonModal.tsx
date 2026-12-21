import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { clearJoinedClass } from '@/store/liveMonitoringSlice';
import { LIVE_CLASS_ENDING } from '@/demoData/liveMonitoringDemoData';
import ModalShell from '@/components/class-activities/ui/ModalShell';
import ModalHeader from '@/components/class-activities/ui/ModalHeader';
import ModalFooter from '@/components/class-activities/ui/ModalFooter';
import { DangerOutlineButton } from '@/components/class-activities/ui/ModalButtons';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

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
  const endTime = (route.params?.liveClass || reduxLiveClass)?.end_time as
    | string
    | undefined;
  const [visible, setVisible] = useState(false);
  const [picked, setPicked] = useState('');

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
    <ModalShell
      visible={visible}
      onClose={() => setVisible(false)}
      width={560}
      height={420}
      dismissOnBackdrop={false}
      statusBarTranslucent
    >
      <View style={styles.body}>
        <ModalHeader
          title={LIVE_CLASS_ENDING.title}
          subtitle={LIVE_CLASS_ENDING.meta}
          subtitleSize="md"
          onClose={() => setVisible(false)}
          gap={12}
        />
        <View style={styles.options}>
          {LIVE_CLASS_ENDING.options.map((option) => (
            <Pressable
              key={option.label}
              style={[styles.option, picked === option.label && styles.optionOn]}
              onPress={() => setPicked(option.label)}
            >
              <Text style={styles.optionLabel}>{option.label}</Text>
              <Text style={styles.optionUntil}>{option.until}</Text>
            </Pressable>
          ))}
        </View>
      </View>
      <ModalFooter>
        <DangerOutlineButton
          label={LIVE_CLASS_ENDING.endLabel}
          onPress={endClass}
        />
      </ModalFooter>
    </ModalShell>
  );
};

export default ClassEndingSoonModal;

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingTop: 24,
    paddingHorizontal: 24,
  },
  options: {
    marginTop: 20,
    gap: 12,
  },
  option: {
    height: 60,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: modalTokens.borderSoft,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  optionOn: {
    borderWidth: 2,
    borderColor: modalTokens.ink,
  },
  optionLabel: {
    flexShrink: 1,
    fontSize: 16,
    lineHeight: 22,
    color: modalTokens.ink,
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  optionUntil: {
    fontSize: 14,
    lineHeight: 18,
    color: modalTokens.muted,
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});
