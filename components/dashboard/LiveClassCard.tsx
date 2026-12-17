import React, { memo, useCallback, useEffect, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { getLiveClass, getScheduleClasses, setUnAuth } from '@/store/classSlice';
import moment from 'moment';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { clearJoinedClass, setJoinedClass } from '@/store/liveMonitoringSlice';
import { logout } from '@/store/authSlice';
import SvgLoader from '@/utils/SvgLoader';
import ClassPrep from './ClassPrep';
import { getGradeChip, getGradeLabel } from '@/utils/grade';
import { FORCE_LIVE_CARD, buildDemoLiveClass } from '@/demoData/demoData';

const REFRESH_MS = 300000;
const TIME_FMT = 'HH:mm:ss';

function useIntervalApi(callback: () => void, delay: number) {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!delay) return;
    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}

const normalizeTime = (time?: string) => (time ? String(time).split('.')[0] : '');

const formatTimeRange = (start?: string, end?: string) => {
  const startLabel = (start ? moment(normalizeTime(start), TIME_FMT) : moment()).format('h:mm A');
  const endLabel = (
    end ? moment(normalizeTime(end), TIME_FMT) : moment().add(30, 'minutes')
  ).format('h:mm A');
  return `${startLabel} – ${endLabel}`;
};

const toJoinedClass = (activeClass: any) => ({
  subject_name: activeClass.subject_name,
  division_name: activeClass.division_name,
  section_name: activeClass.section_name,
  grade_name: activeClass.grade_name,
  division: activeClass.division,
  section: activeClass.section,
  start_time: activeClass.start_time,
  end_time: activeClass.end_time,
  class_details: activeClass.class_details,
  class_schedule_id: activeClass.class_schedule_id,
});

const findPlanCardId = (activeClass: any, cards: any[]) => {
  if (!cards?.length) return undefined;
  const grade = getGradeChip(activeClass).toLowerCase();
  const subject = String(activeClass?.subject_name || '').toLowerCase();
  const match = cards.find((card) => {
    const title = String(card.classTitle || '').toLowerCase();
    const subjectOk = Boolean(subject) && title.includes(subject);
    const gradeOk = !grade || title.includes(grade);
    return subjectOk && gradeOk;
  });
  return (match || cards.find((card) => card.state === 'preped') || cards[0])?.id;
};

const getClassDetails = (c: any) => {
  const details = c?.class_details?.[0];
  const topic = details ? details.topic || details.Topic || '' : '';
  return {
    title: topic || c?.subject_name || 'Class',
    topic,
    isPrepped: Boolean(topic),
  };
};

const LIGHT_CTAS = new Set(['Open plan', 'Prep class']);

const JoinButton = memo(
  ({ onPress, label }: { onPress: () => void; label: string }) => {
    const isLight = LIGHT_CTAS.has(label);
    const inner = (
      <View style={styles.joinButtonInner}>
        <Text
          style={[styles.joinButtonText, isLight && styles.joinButtonTextLight]}
          numberOfLines={1}
        >
          {label}
        </Text>
        <SvgLoader
          svgFilePath="betaRightArrow"
          width={12}
          height={12}
          color={isLight ? '#1F1E1C' : '#FFFFFF'}
        />
      </View>
    );

    if (isLight) {
      return (
        <Pressable
          onPress={onPress}
          style={({ pressed }) => [
            styles.joinButton,
            styles.joinButtonLight,
            pressed && styles.joinButtonPressed,
          ]}
        >
          {inner}
        </Pressable>
      );
    }

    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.joinButton,
          pressed && styles.joinButtonDarkPressed,
        ]}
      >
        {inner}
      </Pressable>
    );
  }
);

type CardBodyProps = {
  activeClass: any;
  isPrepped: boolean;
  onJoin: () => void;
};

const LiveCardBody = memo(({ activeClass, isPrepped, onJoin }: CardBodyProps) => {
  const gradeLabel = getGradeLabel(activeClass);
  const details = getClassDetails(activeClass);
  const subjectLabel = activeClass?.subject_name || details.title || 'Class';
  const startsLater = moment(normalizeTime(activeClass.start_time), TIME_FMT).isAfter(moment());
  const ctaLabel = startsLater
    ? isPrepped
      ? 'Open plan'
      : 'Prep class'
    : 'Join Class';

  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <View style={styles.statusRow}>
          <View style={styles.statusLeft}>
            <View style={styles.statusDot} />
            <View style={styles.liveLabelBox}>
              <Text style={styles.statusText}>LIVE NOW</Text>
              {isPrepped ? (
                <Text style={styles.preppedText}> · PREPPED</Text>
              ) : (
                <Text style={styles.unpreppedText}> · UNPREPPED</Text>
              )}
            </View>
          </View>
          <Text style={styles.time}>
            {formatTimeRange(activeClass.start_time, activeClass.end_time)}
          </Text>
        </View>

        <View style={styles.heroTextBlock}>
          <View style={styles.heroLeftBox}>
            <Text style={styles.meta} numberOfLines={1}>
              {gradeLabel}
            </Text>
            <Text style={styles.subject} numberOfLines={1}>
              {subjectLabel}
            </Text>
            <Text style={styles.topic} numberOfLines={1}>
              {details.topic}
            </Text>
          </View>
          <JoinButton onPress={onJoin} label={ctaLabel} />
        </View>
      </View>
    </View>
  );
});

const LiveSessionCard = ({ selectedDate }: { selectedDate?: string }) => {
  const dispatch = useDispatch<any>();
  const navigation = useNavigation<any>();
  const classPrepRef = useRef<any>(null);

  const planCards = useSelector((state: any) => state.prepStatus.cards);
  const liveClass = useSelector((state: any) => state.classes.liveClass);
  const classTimeline = useSelector((state: any) => state.classes.classTimeline);
  const classLoading = useSelector((state: any) => state.classes.loading);
  const unAuthorised = useSelector((state: any) => state.classes.unAuthorised);

  const date = selectedDate || moment().format('YYYY-MM-DD');
  const isToday = moment(date).isSame(moment(), 'day');
  const schedule = useMemo(
    () => (classTimeline || []).filter((item: any) => !item?.date || item.date === date),
    [classTimeline, date]
  );

  const loadSchedule = useCallback(async () => {
    await dispatch(getScheduleClasses({ date } as any));
  }, [dispatch, date]);

  const refreshLiveInBackground = useCallback(async () => {
    if (!isToday) return;
    await dispatch(getLiveClass(undefined));
  }, [dispatch, isToday]);

  const refreshAll = useCallback(async () => {
    await Promise.all([loadSchedule(), refreshLiveInBackground()]);
  }, [loadSchedule, refreshLiveInBackground]);

  useIntervalApi(refreshAll, isToday ? REFRESH_MS : 0);

  useFocusEffect(
    useCallback(() => {
      refreshAll();
    }, [refreshAll])
  );

  useEffect(() => {
    if (unAuthorised) {
      dispatch(setUnAuth());
      dispatch(logout());
    }
  }, [unAuthorised, dispatch]);

  const activeClass = useMemo(() => {
    if (isToday && liveClass?.class_schedule_id) {
      const match = schedule.find((c: any) => c.class_schedule_id === liveClass.class_schedule_id);
      return match ? { ...match, ...liveClass } : liveClass;
    }

    if (!FORCE_LIVE_CARD) return null;

    return schedule[0] || buildDemoLiveClass();
  }, [isToday, schedule, liveClass]);

  const isPrepped = Boolean(getClassDetails(activeClass || {}).isPrepped);
  const startsLater = moment(normalizeTime(activeClass?.start_time), TIME_FMT).isAfter(moment());
  const joinableClass = useMemo(
    () => (activeClass && !startsLater ? toJoinedClass(activeClass) : null),
    [activeClass, startsLater]
  );

  useEffect(() => {
    if (classLoading) return;
    if (joinableClass) dispatch(setJoinedClass(joinableClass));
    else dispatch(clearJoinedClass());
  }, [classLoading, joinableClass, dispatch]);

  const navigateToMonitor = useCallback(() => {
    if (!joinableClass) return;
    dispatch(setJoinedClass(joinableClass));
    navigation.navigate('live-monitoring', { liveClass: joinableClass });
  }, [joinableClass, dispatch, navigation]);

  const openClassPrep = useCallback(() => {
    classPrepRef.current?.setSelectedClass();
  }, []);

  const openPlan = useCallback(() => {
    navigation.navigate('class-detail', {
      cardId: findPlanCardId(activeClass, planCards),
      tab: 'Plan',
    });
  }, [activeClass, navigation, planCards]);

  const onJoin = useCallback(() => {
    if (startsLater && isPrepped) openPlan();
    else if (startsLater) openClassPrep();
    else navigateToMonitor();
  }, [startsLater, isPrepped, openPlan, openClassPrep, navigateToMonitor]);

  if (!activeClass) return null;

  return (
    <View style={styles.wrap}>
      <LiveCardBody activeClass={activeClass} isPrepped={isPrepped} onJoin={onJoin} />

      {startsLater && !isPrepped ? (
        <View style={styles.prepHost} pointerEvents="box-none">
          <ClassPrep
            item={activeClass}
            selectedClass={activeClass}
            updateTopicSubTopic={noop}
            ref={classPrepRef}
          />
        </View>
      ) : null}
    </View>
  );
};

const noop = () => {};

const styles = StyleSheet.create({
  wrap: {
    flex: 206,
    alignSelf: 'stretch',
    minHeight: 0,
  },
  prepHost: {
    position: 'absolute',
    width: 0,
    height: 0,
    overflow: 'visible',
  },
  card: {
    flex: 1,
    alignSelf: 'stretch',
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    justifyContent: 'center',
  },
  content: {
    alignSelf: 'stretch',
    gap: 16,
  },
  statusRow: {
    alignSelf: 'stretch',
    height: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  statusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
    minWidth: 0,
  },
  statusDot: {
    width: 8,
    height: 8,
    backgroundColor: '#1F1E1C',
    borderRadius: 4,
  },
  liveLabelBox: {
    height: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: '#4A4844',
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
  },
  unpreppedText: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: '#87590A',
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
  },
  preppedText: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: '#4A4844',
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
  },
  heroTextBlock: {
    alignSelf: 'stretch',
    minHeight: 91,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
  },
  heroLeftBox: {
    flex: 1,
    minWidth: 0,
    minHeight: 91,
    gap: 6,
    justifyContent: 'center',
  },
  time: {
    fontSize: 14,
    lineHeight: 17,
    color: '#4A4844',
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
    textAlign: 'right',
  },
  subject: {
    fontSize: 32,
    lineHeight: 39,
    color: '#1A1A1A',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  topic: {
    fontSize: 16,
    lineHeight: 20,
    color: '#4A4844',
    fontFamily: 'Inter_500Medium',
    includeFontPadding: false,
  },
  meta: {
    fontSize: 14,
    lineHeight: 17,
    color: '#1A1A1A',
    fontFamily: 'Inter_500Medium',
    includeFontPadding: false,
  },
  joinButton: {
    width: 124,
    height: 40,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: -16,
    backgroundColor: '#1F1E1C',
    borderWidth: 1,
    borderColor: '#ECEAE4',
    borderRadius: 10,
    overflow: 'hidden',
  },
  joinButtonLight: {
    backgroundColor: '#FFFFFF',
    borderColor: '#EDEBE6',
  },
  joinButtonPressed: {
    backgroundColor: '#F1EFEA',
  },
  joinButtonDarkPressed: {
    opacity: 0.7,
  },
  joinButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  joinButtonText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  joinButtonTextLight: {
    color: '#1F1E1C',
  },
});

export default LiveSessionCard;
