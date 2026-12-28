import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import SvgLoader from '@/utils/SvgLoader';
import {
  getClassTodosForClass,
  type ClassTodoDemo,
} from '@/demoData/overviewDemoData';
import { STAFF_ROOM_STATE_META } from '@/components/staffroom/StaffRoom';
import { selectLecture } from '@/store/prepStatusSlice';

type Props = {
  classId: string;
};

const TodoRow = ({
  todo,
  classId,
}: {
  todo: ClassTodoDemo;
  classId: string;
}) => {
  const navigation = useNavigation<any>();
  const isReflect = todo.kind === 'reflect';
  const { chapterNumber, lectureNumber } = todo;
  const lecture = useSelector(
    selectLecture(classId, chapterNumber, lectureNumber),
  );
  const badge = isReflect
    ? null
    : STAFF_ROOM_STATE_META[lecture?.status ?? 'unpreped'];

  const onPress = () => {
    if (todo.kind === 'prep') {
      navigation.navigate('prep-class', {
        classId,
        chapterNumber,
        lectureNumber,
      });
    }
  };

  return (
    <View style={styles.content}>
      <View style={[styles.iconBox, isReflect && styles.iconBoxWarn]}>
        <SvgLoader
          svgFilePath={isReflect ? 'editPen' : 'document'}
          width={20}
          height={20}
          color={isReflect ? '#87590A' : '#4A4844'}
        />
      </View>
      <View style={styles.textCol}>
        <View style={styles.titleBadgeBox}>
          <Text style={styles.labelText}>{todo.title}</Text>
          {badge ? (
            <View
              style={[styles.badge, { backgroundColor: badge.badgeBackground }]}
            >
              <Text style={[styles.badgeText, { color: badge.badgeTextColor }]}>
                {badge.statusLabel}
              </Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.metaText}>{todo.meta}</Text>
      </View>
      <Pressable
        style={[styles.actionButton, isReflect && styles.actionButtonPrimary]}
        onPress={onPress}
      >
        <Text
          style={[
            styles.actionButtonText,
            isReflect && styles.actionButtonPrimaryText,
          ]}
        >
          {todo.actionLabel}
        </Text>
      </Pressable>
    </View>
  );
};

const ClassTodo = ({ classId }: Props) => {
  const todos = getClassTodosForClass(classId);

  return (
    <View style={styles.panel}>
      <Text style={styles.titleText}>To do for this class</Text>
      {todos.length > 0 ? (
        todos.map((todo) => (
          <TodoRow key={todo.id} todo={todo} classId={classId} />
        ))
      ) : (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyTitle}>You're all caught up</Text>
          <Text style={styles.emptySubtitle}>
            Nothing waiting for this class right now
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    flex: 252,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    gap: 16,
  },
  titleText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_600SemiBold',
    includeFontPadding: false,
  },
  emptyBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  emptyTitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
    textAlign: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderRadius: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxWarn: {
    backgroundColor: '#FBF2DF',
  },
  textCol: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  titleBadgeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  labelText: {
    fontSize: 14,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  metaText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  badge: {
    width: 89,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 10,
    lineHeight: 14,
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  actionButton: {
    width: 104,
    height: 48,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonPrimary: {
    backgroundColor: '#1F1E1C',
    borderColor: '#1F1E1C',
  },
  actionButtonText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  actionButtonPrimaryText: {
    color: '#FFFFFF',
  },
});

export default ClassTodo;
