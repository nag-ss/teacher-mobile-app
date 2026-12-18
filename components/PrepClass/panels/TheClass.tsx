import React, { useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import SvgLoader from '@/utils/SvgLoader';
import AddActivityPopup, {
  type AddActivityAnchor,
  type AddActivityOption,
} from '@/components/AddActivityPopup';
import AddQuizModal from '@/components/PrepClass/AddQuizModal';
import {
  PREP_CLASS_ADD_ROW,
  PREP_CLASS_HEADER,
  PREP_CLASS_ROWS,
} from '@/demoData/prepClassDemoData';

const TheClass = () => {
  const navigation = useNavigation<any>();
  const addRowRef = useRef<View>(null);
  const [addAnchor, setAddAnchor] = useState<AddActivityAnchor | null>(null);
  const [showAddQuizModal, setShowAddQuizModal] = useState(false);

  const openAddPopup = () => {
    addRowRef.current?.measureInWindow((x, y, _width, height) => {
      setAddAnchor({ x, y, height });
    });
  };

  const onSelectActivity = (option: AddActivityOption) => {
    if (option === 'quiz') setShowAddQuizModal(true);
  };

  return (
    <View style={styles.panel}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{PREP_CLASS_HEADER.title}</Text>
        <Text style={styles.headerMeta}>
          <Text style={styles.metaBold}>{PREP_CLASS_HEADER.durationLabel}</Text>
          <Text style={styles.metaRegular}>
            {PREP_CLASS_HEADER.breakdownLabel}
          </Text>
        </Text>
      </View>

      {PREP_CLASS_ROWS.map((row) => {
        const tone = row.tone ?? 'light';
        return (
          <Pressable
            key={row.title}
            style={({ pressed }) => [
              styles.card,
              { height: row.height ?? 90 },
              pressed && styles.cardPressed,
            ]}
            onPress={() => {
              if (row.title === 'Quiz') navigation.navigate('quiz-view');
            }}
          >
            <View
              style={[
                styles.iconBox,
                tone === 'dark' && styles.iconBoxDark,
                tone === 'outline' && styles.iconBoxOutline,
              ]}
            >
              <SvgLoader
                svgFilePath={row.icon}
                width={20}
                height={20}
                color={tone === 'dark' ? '#FFFFFF' : '#4A4844'}
              />
            </View>

            <View style={styles.rowTextCol}>
              <Text style={styles.rowTitle}>{row.title}</Text>
              <Text style={styles.rowMeta} numberOfLines={1}>
                {row.meta}
              </Text>
              {row.hint ? (
                <View style={styles.rowHintBox}>
                  <SvgLoader
                    svgFilePath="notificationIconSparkle"
                    width={12}
                    height={12}
                    color="#21C17C"
                  />
                  <Text style={styles.rowHint}>{row.hint}</Text>
                </View>
              ) : null}
            </View>

            <View style={styles.menuButton}>
              <SvgLoader
                svgFilePath="dottedMenu"
                width={20}
                height={20}
                color="#1F1E1C"
              />
            </View>
          </Pressable>
        );
      })}
      <Pressable ref={addRowRef} style={styles.dashedBox} onPress={openAddPopup}>
        <SvgLoader svgFilePath="plus" width={16} height={16} color="#4A4844" />
        <Text style={styles.addTitle}>{PREP_CLASS_ADD_ROW.title}</Text>
        <Text style={styles.addHint}>{PREP_CLASS_ADD_ROW.hint}</Text>
      </Pressable>

      <AddActivityPopup
        show={addAnchor != null}
        anchor={addAnchor}
        onClose={() => setAddAnchor(null)}
        onSelect={onSelectActivity}
      />

      <AddQuizModal
        show={showAddQuizModal}
        onCancel={() => setShowAddQuizModal(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    flex: 676,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    paddingTop: 28,
    gap: 6,
  },
  header: {
    height: 32,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_600SemiBold',
    includeFontPadding: false,
  },
  headerMeta: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    includeFontPadding: false,
  },
  metaBold: {
    fontFamily: 'Inter_700Bold',
  },
  metaRegular: {
    fontFamily: 'Inter_400Regular',
  },
  card: {
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderRadius: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cardPressed: {
    backgroundColor: '#F6F5F1',
  },
  dashedBox: {
    height: 48,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderStyle: 'dashed',
    borderRadius: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addTitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4A4844',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  addHint: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxDark: {
    backgroundColor: '#1F1E1C',
  },
  iconBoxOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  menuButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTextCol: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  rowTitle: {
    height: 24,
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  rowMeta: {
    height: 20,
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  rowHintBox: {
    marginTop: 4,
    minHeight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rowHint: {
    flex: 1,
    minWidth: 0,
    fontSize: 12,
    lineHeight: 16,
    color: '#085041',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});

export default TheClass;
