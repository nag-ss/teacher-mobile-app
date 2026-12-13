import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Modal,
  FlatList,
} from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import {
  getAssessmentsForClass,
  type AssessmentKind,
} from '@/demoData/assessmentsDemoData';
import { getPlanForClass } from '@/demoData/planDemoData';

type AssessmentsFilter = 'All' | AssessmentKind;

type Props = {
  classId: string;
  kindFilter: AssessmentsFilter;
  selectedChapterNumber: number | null;
  onSelectChapter: (chapterNumber: number | null) => void;
};

const ChapterFilter = ({
  classId,
  kindFilter,
  selectedChapterNumber,
  onSelectChapter,
}: Props) => {
  const [open, setOpen] = useState(false);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0 });
  const chipRef = useRef<View>(null);

  const options = useMemo(() => {
    const items = getAssessmentsForClass(classId).filter(
      (item) => kindFilter === 'All' || item.kind === kindFilter,
    );
    const counts = new Map<number, number>();
    items.forEach((item) => {
      counts.set(item.chapterNumber, (counts.get(item.chapterNumber) ?? 0) + 1);
    });

    return [
      { chapterNumber: null, title: 'All chapters', count: items.length },
      ...getPlanForClass(classId).chapters.map((chapter) => ({
        chapterNumber: chapter.number,
        title: chapter.title,
        count: counts.get(chapter.number) ?? 0,
      })),
    ];
  }, [classId, kindFilter]);

  const selectedTitle =
    options.find((option) => option.chapterNumber === selectedChapterNumber)
      ?.title ?? 'All chapters';

  useEffect(() => {
    setOpen(false);
  }, [classId]);

  const openMenu = () => {
    chipRef.current?.measureInWindow((x, y, _width, height) => {
      setMenuPos({ left: x, top: y + height + 8 });
      setOpen(true);
    });
  };

  return (
    <>
      <Pressable
        ref={chipRef}
        onPress={() => (open ? setOpen(false) : openMenu())}
        style={[styles.chip, styles.chipIdle, styles.chapterBox]}
      >
        <Text style={styles.chipText} numberOfLines={1}>
          {selectedTitle}
        </Text>
        <View style={open ? styles.arrowOpen : undefined}>
          <SvgLoader
            svgFilePath="classDetailDownArrow"
            width={20}
            height={20}
            color="#1F1E1C"
          />
        </View>
      </Pressable>

      <Modal
        transparent
        visible={open}
        animationType="none"
        onRequestClose={() => setOpen(false)}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={() => setOpen(false)}
        />
        <View style={[styles.dropdown, menuPos]}>
          <FlatList
            style={styles.dropdownList}
            data={options}
            keyExtractor={(option) => String(option.chapterNumber ?? 'all')}
            showsVerticalScrollIndicator={false}
            renderItem={({ item: option }) => {
              const selected = option.chapterNumber === selectedChapterNumber;
              return (
                <Pressable
                  onPress={() => {
                    onSelectChapter(option.chapterNumber);
                    setOpen(false);
                  }}
                  style={[
                    styles.dropdownItem,
                    selected && styles.dropdownItemOn,
                  ]}
                >
                  <Text
                    style={[
                      styles.dropdownText,
                      styles.dropdownTitle,
                      selected && styles.dropdownTextOn,
                    ]}
                    numberOfLines={1}
                  >
                    {option.title}
                  </Text>
                  <Text
                    style={[
                      styles.dropdownText,
                      selected && styles.dropdownTextOn,
                    ]}
                  >
                    {option.count}
                  </Text>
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
  chapterBox: {
    maxWidth: 220,
    flexDirection: 'row',
    gap: 4,
    paddingHorizontal: 12,
  },
  chip: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipIdle: {
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  chipText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  arrowOpen: {
    transform: [{ rotate: '180deg' }],
  },
  dropdown: {
    position: 'absolute',
    width: 300,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#1F1E1C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  dropdownList: {
    maxHeight: 48 * 4,
  },
  dropdownItem: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    borderRadius: 12,
    gap: 8,
  },
  dropdownItemOn: {
    backgroundColor: '#F6F5F1',
  },
  dropdownText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  dropdownTitle: {
    flex: 1,
  },
  dropdownTextOn: {
    fontFamily: 'Inter_600SemiBold',
  },
});

export default ChapterFilter;
