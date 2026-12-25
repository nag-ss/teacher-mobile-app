import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  FlatList,
  Modal,
} from 'react-native';
import moment from 'moment';
import { useNavigation } from '@react-navigation/native';
import SvgLoader from '@/utils/SvgLoader';
import {
  DEMO_STAFF_ROOM_CARDS,
  type StaffRoomCardDemo,
} from '@/demoData/staffRoomDemoData';
import { STAFF_ROOM_STATE_META } from '@/components/staffroom/StaffRoom';

const LIST_HEIGHT = 56 * 4 + 4 * 3; // 4 rows + gaps
const PERIODS = ['Week', 'Month', 'Term'] as const;

type Props = {
  selected: StaffRoomCardDemo;
  onSelect: (card: StaffRoomCardDemo) => void;
  showConfirmPlan?: boolean;
  onConfirmPlan?: () => void;
  showPeriodToggle?: boolean;
};

const ClassDetailHeader = ({
  selected,
  onSelect,
  showConfirmPlan = false,
  onConfirmPlan,
  showPeriodToggle = false,
}: Props) => {
  const navigation = useNavigation<any>();
  const subtitleRef = useRef<Text>(null);

  const [open, setOpen] = useState(false);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0 });
  const [period, setPeriod] = useState<(typeof PERIODS)[number]>('Term');

  const openMenu = () => {
    subtitleRef.current?.measureInWindow((x, y, _w, h) => {
      setMenuPos({ left: x, top: y + h + 8 });
      setOpen(true);
    });
  };

  const pick = (card: StaffRoomCardDemo) => {
    onSelect(card);
    setOpen(false);
  };

  return (
    <>
      <View style={styles.header}>
        <Pressable
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <SvgLoader
            svgFilePath="classDetailBackArrow"
            width={22}
            height={22}
            color="#1F1E1C"
          />
        </Pressable>

        <Pressable style={styles.titleBlock} onPress={openMenu}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{selected.classTitle}</Text>
            <View style={open ? styles.arrowOpen : undefined}>
              <SvgLoader
                svgFilePath="classDetailDownArrow"
                width={24}
                height={24}
                color="#1F1E1C"
              />
            </View>
          </View>
          <Text ref={subtitleRef} style={styles.subtitle}>
            {moment().format('ddd D MMM')}
          </Text>
        </Pressable>

        {showPeriodToggle ? (
          <View style={styles.periodToggle}>
            {PERIODS.map((item) => (
              <Pressable
                key={item}
                onPress={() => setPeriod(item)}
                style={[
                  styles.periodItem,
                  period === item && styles.periodItemActive,
                ]}
              >
                <Text
                  style={[
                    styles.periodText,
                    period === item && styles.periodTextActive,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
        ) : null}

        {showConfirmPlan ? (
          <Pressable
            style={({ pressed }) => [
              styles.onqBtn,
              pressed && styles.onqBtnPressed,
            ]}
            onPress={onConfirmPlan}
          >
            <Text style={styles.onqBtnText}>Confirm plan</Text>
          </Pressable>
        ) : null}
      </View>

      <Modal transparent visible={open} animationType="none" onRequestClose={() => setOpen(false)}>
        <Pressable style={StyleSheet.absoluteFill} onPress={() => setOpen(false)} />
        <View style={[styles.menu, menuPos]}>
          <FlatList
            style={{ height: LIST_HEIGHT }}
            contentContainerStyle={styles.listContent}
            data={DEMO_STAFF_ROOM_CARDS}
            keyExtractor={(card) => card.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item: card }) => {
              const meta = STAFF_ROOM_STATE_META[card.state];
              return (
                <Pressable
                  onPress={() => pick(card)}
                  style={[styles.item, card.id === selected.id && styles.itemOn]}
                >
                  <Text style={styles.itemTitle}>{card.classTitle}</Text>
                  <View style={[styles.badge, { backgroundColor: meta.badgeBackground }]}>
                    <Text style={[styles.badgeText, { color: meta.badgeTextColor }]}>
                      {meta.statusLabel}
                    </Text>
                  </View>
                </Pressable>
              );
            }}
          />
        </View>
      </Modal>
    </>
  );
};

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
  },
  titleRow: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
    alignSelf: 'flex-start',
  },
  periodToggle: {
    height: 40,
    flexDirection: 'row',
    backgroundColor: '#ECEAE4',
    borderRadius: 12,
    padding: 4,
  },
  periodItem: {
    width: 80,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  periodItemActive: {
    backgroundColor: '#FFFFFF',
  },
  periodText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  periodTextActive: {
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  onqBtn: {
    height: 40,
    backgroundColor: '#1F1E1C',
    borderRadius: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  onqBtnPressed: {
    opacity: 0.7,
  },
  onqBtnText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  arrowOpen: {
    transform: [{ rotate: '180deg' }],
  },
  menu: {
    position: 'absolute',
    width: 420,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#1F1E1C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  listContent: {
    gap: 4,
  },
  item: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
  },
  itemOn: {
    backgroundColor: '#F6F5F1',
    borderRadius: 12,
  },
  itemTitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  badge: {
    width: 96,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 10,
    lineHeight: 14,
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
});

export default ClassDetailHeader;
