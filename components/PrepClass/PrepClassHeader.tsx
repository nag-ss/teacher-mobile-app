import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import SvgLoader from '@/utils/SvgLoader';
import {
  getClassPlanForClass,
  getClassTodosForClass,
} from '@/demoData/overviewDemoData';
import type { StaffRoomCardDemo } from '@/demoData/staffRoomDemoData';

type Props = {
  selected: StaffRoomCardDemo;
};

const isClassTime = (part: string) =>
  /\b\d{1,2}:\d{2}\b/.test(part) ||
  /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun|Today|Tomorrow|Yesterday)\b/i.test(part);

const PrepClassHeader = ({ selected }: Props) => {
  const navigation = useNavigation<any>();
  const prep = getClassTodosForClass(selected.id).find(
    (todo) => todo.kind === 'prep',
  );
  const parts = prep?.meta.split(' · ') ?? [];
  const time = parts.find(isClassTime);
  const title =
    parts.filter((part) => part !== time).join(' · ') || selected.topic;
  const pill = getClassPlanForClass(selected.id).topicLabel;
  const subtitle = [selected.classTitle, time || selected.scheduleLabel]
    .filter(Boolean)
    .join(' · ');

  const goBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate('class-detail', { cardId: selected.id });
  };

  return (
    <View style={styles.header}>
      <Pressable style={styles.backBtn} onPress={goBack}>
        <SvgLoader
          svgFilePath="classDetailBackArrow"
          width={22}
          height={22}
          color="#1F1E1C"
        />
      </Pressable>

      <View style={styles.titleBlock}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          <View style={styles.pill}>
            <Text style={styles.pillText} numberOfLines={1}>
              {pill}
            </Text>
          </View>
        </View>
        <Text style={styles.subtitle} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>
    </View>
  );
};

export default PrepClassHeader;

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexShrink: 0,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  backBtn: {
    width: 48,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    flex: 1,
    height: 48,
    justifyContent: 'center',
    gap: 2,
  },
  titleRow: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    flexShrink: 1,
    fontSize: 24,
    lineHeight: 32,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  pill: {
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: '#8A8880',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});
