import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import SvgLoader from '@/utils/SvgLoader';

const LOGO_MARGIN_TOP = 6;
const LOGO_SIZE = 48;
const MENU_ITEM_WIDTH = 88;
const AVATAR_SIZE = 48;
const SIDEBAR_WIDTH = 104;
const HOME_PADDING = 24;
const HOME_HEADER_HEIGHT = 56;
const HOME_HEADER_MARGIN_BOTTOM = 16;

const menuItems = [
  { icon: 'sidebarHome', label: 'Home', route: 'Home' },
  { icon: 'sidebarClasses', label: 'Staff Room', route: 'Classes' },
  { icon: 'sidebarStudent360', label: 'Live Class', route: 'live-monitoring' },
  { icon: 'sidebarStudent360', label: 'Student360', route: 'Analytics' },
  { icon: 'sidebarCalendar', label: 'Calender', route: 'Calendar' },
] as const;

const getInitials = (firstName?: string, lastName?: string) => {
  const first = firstName?.trim()?.[0] ?? '';
  const last = lastName?.trim()?.[0] ?? '';
  return `${first}${last}`.toUpperCase() || 'U';
};

type SidebarProps = {
  navigation: any;
  currentRoute?: string;
  onLogoutPress?: () => void;
};

const Sidebar = ({
  navigation,
  currentRoute = 'Home',
  onLogoutPress,
}: SidebarProps) => {
  const { user } = useSelector((state: any) => state.user);
  const joinedClass = useSelector((state: any) => state.liveMonitor.joinedClass);
  const initials = getInitials(user?.first_name, user?.last_name);
  const liveClassOpen = Boolean(joinedClass);

  const isActive = (route: string) =>
    currentRoute === route ||
    ((currentRoute === 'class-detail' ||
      currentRoute === 'prep-class' ||
      currentRoute === 'quiz-view') &&
      route === 'Classes');

  const logoBoxHeight = LOGO_SIZE;
  const menuMarginTop = Math.max(
    0,
    HOME_HEADER_HEIGHT + HOME_HEADER_MARGIN_BOTTOM - LOGO_MARGIN_TOP - logoBoxHeight
  );

  return (
    <View
      style={[
        styles.sidebar,
        {
          width: SIDEBAR_WIDTH,
          marginTop: HOME_PADDING,
          marginBottom: HOME_PADDING,
        },
      ]}
    >
      <View style={[styles.topBox, { width: MENU_ITEM_WIDTH }]}>
        <View
          style={[
            styles.logoBox,
            {
              width: LOGO_SIZE + 20,
              height: logoBoxHeight,
              marginTop: LOGO_MARGIN_TOP,
            },
          ]}
        >
          <View
            style={[
              styles.logoInner,
              { width: LOGO_SIZE, height: LOGO_SIZE },
            ]}
          >
            <SvgLoader
              svgFilePath="sidebarLogo"
              width={LOGO_SIZE}
              height={LOGO_SIZE}
            />
          </View>
        </View>
        <View
          style={[
            styles.menuBox,
            { width: MENU_ITEM_WIDTH, marginTop: menuMarginTop },
          ]}
        >
          {menuItems.map((item) => {
            const active = isActive(item.route);
            const disabled = item.route === 'live-monitoring' && !liveClassOpen;

            return (
              <TouchableOpacity
                key={item.route}
                style={[
                  styles.menuItem,
                  {
                    width: MENU_ITEM_WIDTH,
                    height: 56,
                  },
                  active && styles.menuItemActive,
                  disabled && styles.menuItemDisabled,
                ]}
                activeOpacity={0.7}
                disabled={disabled}
                onPress={() => {
                  if (item.route === 'live-monitoring') {
                    navigation.navigate(item.route, { liveClass: joinedClass });
                    return;
                  }
                  navigation.navigate(item.route);
                }}
              >
                <SvgLoader
                  svgFilePath={item.icon}
                  width={20}
                  height={20}
                  color={active ? '#FFFFFF' : '#8A8880'}
                />
                <View style={styles.menuLabelBox}>
                  <Text
                    style={[styles.menuLabel, active && styles.menuLabelActive]}
                    numberOfLines={1}
                  >
                    {item.label}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}

          <View
            style={[
              styles.avatar,
              {
                width: AVATAR_SIZE,
                height: AVATAR_SIZE,
                borderRadius: AVATAR_SIZE / 2,
              },
            ]}
          >
            <Text style={styles.avatarText} numberOfLines={1}>
              {initials}
            </Text>
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.logoutButton,
          {
            width: MENU_ITEM_WIDTH,
            height: 56,
            marginBottom: LOGO_MARGIN_TOP,
          },
        ]}
        onPress={() => onLogoutPress?.()}
        activeOpacity={0.7}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <View style={styles.logoutIconBox}>
          <SvgLoader svgFilePath="sidebarLogout" width={20} height={20} />
        </View>
        <Text style={styles.logoutLabel} numberOfLines={1}>
          Log Out
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Sidebar;

const styles = StyleSheet.create({
  sidebar: {
    alignSelf: 'stretch',
    backgroundColor: '#FFFFFF',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 16,
    overflow: 'hidden',
  },
  topBox: {
    alignItems: 'center',
  },
  logoBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuBox: {
    alignItems: 'center',
    gap: 12,
  },
  menuItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuItemActive: {
    backgroundColor: '#1F1E1C',
    borderRadius: 12,
  },
  menuItemDisabled: {
    opacity: 0.35,
  },
  menuLabelBox: {
    alignSelf: 'stretch',
    height: 16,
    justifyContent: 'center',
  },
  menuLabel: {
    fontSize: 12,
    color: '#8A8880',
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
  },
  menuLabelActive: {
    color: '#FFFFFF',
  },
  avatar: {
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  avatarText: {
    fontSize: 14,
    color: '#8A8880',
    fontFamily: 'Inter_700Bold',
    textAlign: 'center',
  },
  logoutButton: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  logoutIconBox: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutLabel: {
    fontSize: 12,
    color: '#8A8880',
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
  },
});
