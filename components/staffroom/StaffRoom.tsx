import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import moment from 'moment';

type StaffRoomProps = {
  completed?: number;
  total?: number;
};

const StaffRoom = ({ completed = 0, total = 0 }: StaffRoomProps) => {
  const dateLabel = moment().format('ddd D MMM');
  const progress = total > 0 ? Math.min(Math.max(completed / total, 0), 1) : 0;

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.greetingWrap}>
          <View style={styles.greetingBox}>
            <Text style={styles.greetingText}>Staff Room</Text>
          </View>
          <View style={styles.subGreetingBox}>
            <Text style={styles.subGreetingText}>{dateLabel}</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.cardTopBox}>
            <View style={styles.cardTopInner}>
              <View style={styles.cardTopGreen}>
                <Text style={styles.cardTopGreenText}>VIII-A · Algebra</Text>
              </View>
              <View style={styles.cardTopBlue}>
                <Text style={styles.cardTopBlueText}>48 students</Text>
              </View>
            </View>
            <View style={styles.cardTopRight}>
              <View style={styles.cardTopRightTextBox}>
                <Text style={styles.cardTopRightText}>Unpreped</Text>
              </View>
            </View>
          </View>
          <View style={styles.cardMiddleBox}>
            <View style={styles.cardMiddleInner}>
              <View style={styles.cardMiddleRow1}>
                <Text style={styles.cardMiddleNextText}>NEXT</Text>
              </View>
              <View style={styles.cardMiddleRow2}>
                <Text style={styles.cardMiddleTimeText}>Today 11:30</Text>
              </View>
              <View style={styles.cardMiddleRow3}>
                <Text style={styles.cardMiddleLectureText}>
                  Lecture 6 · Perfect squares
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.cardBottomBox}>
            <View style={styles.cardBottomInner}>
              <View style={styles.cardBottomTop}>
                <View style={styles.cardBottomLabel}>
                  <Text style={styles.cardBottomLabelText}>Factorisation</Text>
                  <View style={styles.cardBottomCount}>
                    <Text style={styles.cardBottomLabelText}>
                      {completed} of {total}
                    </Text>
                  </View>
                </View>
              </View>
              <View style={styles.cardBottomBar}>
                <View
                  style={[
                    styles.cardBottomBarFill,
                    { width: `${progress * 100}%` },
                  ]}
                />
              </View>
            </View>
          </View>
          <View style={styles.cardFooterBox}>
            <Pressable
              style={({ pressed }) => [
                styles.cardFooterAction,
                pressed && styles.cardFooterActionPressed,
              ]}
              onPress={() => {}}
            >
              <View style={styles.cardFooterActionInner}>
                <Text style={styles.cardFooterActionText}>Prep Class</Text>
              </View>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E4E2DC',
    padding: 24,
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  greetingWrap: {
    flex: 1,
    height: 52,
    justifyContent: 'center',
  },
  greetingBox: {
    height: 32,
    justifyContent: 'center',
  },
  greetingText: {
    fontSize: 24,
    lineHeight: 32,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  subGreetingBox: {
    height: 16,
    justifyContent: 'center',
  },
  subGreetingText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#8A8880',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  card: {
    width: 376,
    height: 280,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  cardTopBox: {
    width: 336,
    height: 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    overflow: 'visible',
  },
  cardTopInner: {
    height: 48,
    justifyContent: 'center',
  },
  cardTopRight: {
    width: 96,
    height: 28,
    backgroundColor: '#FBF2DF',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTopRightTextBox: {
    height: 28,
    paddingHorizontal: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTopRightText: {
    fontSize: 10,
    lineHeight: 14,
    color: '#87590A',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
    textAlign: 'center',
  },
  cardTopGreen: {
    height: 28,
    justifyContent: 'center',
  },
  cardTopGreenText: {
    fontSize: 20,
    lineHeight: 28,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  cardTopBlue: {
    height: 20,
    justifyContent: 'center',
  },
  cardTopBlueText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  cardMiddleBox: {
    width: 336,
    height: 80,
    justifyContent: 'flex-end',
  },
  cardMiddleInner: {
    width: 336,
    height: 64,
  },
  cardMiddleRow1: {
    width: 336,
    height: 16,
    justifyContent: 'center',
  },
  cardMiddleNextText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  cardMiddleRow2: {
    width: 336,
    height: 28,
    justifyContent: 'center',
  },
  cardMiddleTimeText: {
    fontSize: 16,
    lineHeight: 28,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  cardMiddleRow3: {
    width: 336,
    height: 20,
    justifyContent: 'center',
  },
  cardMiddleLectureText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  cardBottomBox: {
    width: 336,
    height: 44,
    justifyContent: 'flex-end',
  },
  cardBottomInner: {
    width: 336,
    height: 28,
    justifyContent: 'space-between',
  },
  cardBottomTop: {
    width: 336,
    height: 16,
    justifyContent: 'center',
  },
  cardBottomLabel: {
    width: 336,
    height: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardBottomCount: {
    height: 16,
    justifyContent: 'center',
  },
  cardBottomLabelText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  cardBottomBar: {
    width: 336,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E4E1D9',
    overflow: 'hidden',
  },
  cardBottomBarFill: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1F1E1C',
  },
  cardFooterBox: {
    width: 336,
    height: 40,
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  cardFooterAction: {
    width: 104,
    height: 40,
    borderWidth: 1,
    borderColor: '#1F1E1C',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardFooterActionPressed: {
    backgroundColor: '#F1EFEA',
  },
  cardFooterActionInner: {
    width: 84,
    height: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardFooterActionText: {
    fontSize: 12,
    lineHeight: 17,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
});

export default StaffRoom;
