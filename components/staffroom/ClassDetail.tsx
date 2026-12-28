import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import ClassDetailHeader from '@/components/staffroom/ClassDetailHeader';
import Overview from '@/components/staffroom/tabs/Overview/Overview';
import Plan from '@/components/staffroom/tabs/Plan/Plan';
import Documents from '@/components/staffroom/tabs/Documents/Documents';
import Assessments from '@/components/staffroom/tabs/Assessments/Assessments';
import Students from '@/components/staffroom/tabs/Students/Students';
import Analytics from '@/components/staffroom/tabs/Analytics/Analytics';
import { type StaffRoomCardDemo } from '@/demoData/staffRoomDemoData';

const TABS = [
  'Overview',
  'Plan',
  'Documents',
  'Assessments',
  'Students',
  'Analytics',
] as const;

type TabName = (typeof TABS)[number];

const ClassDetail = () => {
  const route = useRoute<any>();
  const cards = useSelector(
    (state: any) => state.prepStatus.cards as StaffRoomCardDemo[],
  );
  const [activeTab, setActiveTab] = useState<TabName>('Overview');
  const [showConfirmPlan, setShowConfirmPlan] = useState(false);
  const [planFocus, setPlanFocus] = useState<{
    chapterNumber: number;
    lectureNumber: number;
  } | null>(null);
  const [selectedClassId, setSelectedClassId] = useState(
    () => route.params?.cardId || cards[0]?.id,
  );

  const selectedClass =
    cards.find((card) => card.id === selectedClassId) || cards[0];

  useEffect(() => {
    if (route.params?.cardId) {
      setSelectedClassId(route.params.cardId);
    }
  }, [route.params?.cardId]);

  useEffect(() => {
    if (route.params?.tab === 'Plan') {
      setActiveTab('Plan');
      setPlanFocus(null);
    }
    // Runs each time the screen is opened with params, even with the same tab.
  }, [route.params]);

  const pane = (tab: TabName, child: React.ReactNode) => (
    <View
      key={tab}
      style={[styles.tabPane, activeTab !== tab && styles.tabPaneHidden]}
      pointerEvents={activeTab === tab ? 'auto' : 'none'}
    >
      {child}
    </View>
  );

  if (!selectedClass) return null;

  return (
    <View style={styles.screen}>
      <ClassDetailHeader
        selected={selectedClass}
        onSelect={(card) => {
          setSelectedClassId(card.id);
          setShowConfirmPlan(false);
          setPlanFocus(null);
        }}
        showConfirmPlan={showConfirmPlan}
        onConfirmPlan={() => setShowConfirmPlan(false)}
      />

      <View style={styles.tabBar}>
        {TABS.map((tab, index) => {
          const isActive = activeTab === tab;
          return (
            <Pressable
              key={tab}
              style={[styles.tabItem, index === 0 && styles.tabItemFirst]}
              onPress={() => setActiveTab(tab)}
            >
              <View style={styles.tabLabel}>
                <Text style={[styles.tabText, styles.tabTextActive, styles.tabTextSizer]}>
                  {tab}
                </Text>
                <Text
                  style={[
                    styles.tabText,
                    styles.tabTextVisible,
                    isActive && styles.tabTextActive,
                  ]}
                >
                  {tab}
                </Text>
                {isActive ? <View style={styles.tabIndicator} /> : null}
              </View>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.tabContent}>
        {pane('Overview', <Overview classId={selectedClass.id} />)}
        {pane(
          'Plan',
          <Plan
            classId={selectedClass.id}
            focusChapterNumber={planFocus?.chapterNumber}
            focusLectureNumber={planFocus?.lectureNumber}
            onPlanChanged={() => setShowConfirmPlan(true)}
          />,
        )}
        {pane(
          'Documents',
          <Documents
            classId={selectedClass.id}
            onGoToLecture={(chapterNumber, lectureNumber) => {
              setPlanFocus({ chapterNumber, lectureNumber });
              setActiveTab('Plan');
            }}
          />,
        )}
        {pane('Assessments', <Assessments />)}
        {pane('Students', <Students />)}
        {pane('Analytics', <Analytics />)}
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
  tabBar: {
    height: 48,
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#D9D7D0',
  },
  tabItem: {
    height: 48,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  tabItemFirst: {
    paddingLeft: 0,
  },
  tabLabel: {
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabText: {
    fontSize: 16,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
    textAlign: 'center',
  },
  tabTextSizer: {
    opacity: 0,
  },
  tabTextVisible: {
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
  },
  tabTextActive: {
    color: '#1F1E1C',
    fontFamily: 'Inter_700Bold',
  },
  tabIndicator: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 3,
    backgroundColor: '#1F1E1C',
  },
  tabContent: {
    flex: 1,
    minHeight: 0,
  },
  tabPane: {
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    bottom: 0,
  },
  tabPaneHidden: {
    opacity: 0,
  },
});

export default ClassDetail;
