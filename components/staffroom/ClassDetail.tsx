import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import moment from 'moment';
import SvgLoader from '@/utils/SvgLoader';
import Overview from '@/components/staffroom/tabs/Overview';
import Plan from '@/components/staffroom/tabs/Plan';
import Documents from '@/components/staffroom/tabs/Documents';
import Assessments from '@/components/staffroom/tabs/Assessments';
import Students from '@/components/staffroom/tabs/Students';
import Analytics from '@/components/staffroom/tabs/Analytics';

const TABS = [
  'Overview',
  'Plan',
  'Documents',
  'Assessments',
  'Students',
  'Analytics',
] as const;

type TabName = (typeof TABS)[number];

const TAB_CONTENT: Record<TabName, React.ComponentType> = {
  Overview,
  Plan,
  Documents,
  Assessments,
  Students,
  Analytics,
};

const ClassDetail = () => {
  const [activeTab, setActiveTab] = useState<TabName>('Overview');
  const ActiveContent = TAB_CONTENT[activeTab];

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.innerBox}>
          <View style={styles.iconBox}>
            <SvgLoader
              svgFilePath="classDetailBackArrow"
              width={22}
              height={22}
              color="#1F1E1C"
            />
          </View>
          <View style={styles.titleBox}>
            <View style={styles.titleInner}>
              <Text style={styles.title}>VIII-A · Algebra</Text>
              <SvgLoader
                svgFilePath="classDetailDownArrow"
                width={20}
                height={20}
                color="#1F1E1C"
              />
            </View>
            <View style={styles.subtitleBox}>
              <Text style={styles.subtitle}>{moment().format('ddd D MMM')}</Text>
            </View>
          </View>
        </View>
      </View>
      <View style={styles.belowHeader}>
        <View style={styles.tabBox}>
          {TABS.map((tab, index) => {
            const isActive = activeTab === tab;

            return (
              <Pressable
                key={tab}
                style={[styles.tabItem, index === 0 && styles.tabItemFirst]}
                onPress={() => setActiveTab(tab)}
              >
                <View style={styles.tabLabel}>
                  <Text
                    style={[styles.tabText, isActive && styles.tabTextActive]}
                  >
                    {tab}
                  </Text>
                  {isActive ? <View style={styles.tabIndicator} /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>
      <View style={styles.tabContent}>
        <ActiveContent />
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
  header: {
    height: 56,
    marginBottom: 16,
    justifyContent: 'center',
  },
  belowHeader: {
    height: 48,
    alignSelf: 'stretch',
    borderBottomWidth: 2,
    borderBottomColor: '#D9D7D0',
  },
  tabBox: {
    width: 1172,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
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
  tabTextActive: {
    color: '#1F1E1C',
    fontFamily: 'Inter_700Bold',
  },
  tabIndicator: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 2,
    height: 2,
    backgroundColor: '#1F1E1C',
  },
  tabContent: {
    flex: 1,
  },
  innerBox: {
    width: 386,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconBox: {
    width: 48,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBox: {
    width: 322,
    height: 48,
  },
  titleInner: {
    width: 322,
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  subtitleBox: {
    width: 322,
    height: 16,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    lineHeight: 32,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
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

export default ClassDetail;
