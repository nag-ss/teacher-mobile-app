import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Modal,
  TextInput,
  FlatList,
} from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { useKeyboardDownNudge } from './hooks/useKeyboardDownNudge';
import type { PlanLectureDemo } from '@/demoData/planDemoData';

const MODAL_WIDTH = 640;
const MODAL_HEIGHT = 476;
const START_OF_CHAPTER = -1;
const DROPDOWN_ROW_HEIGHT = 40;
const DROPDOWN_VISIBLE_ROWS = 2;

type Props = {
  visible: boolean;
  chapterTitle: string;
  lectures: PlanLectureDemo[];
  onClose: () => void;
  onSave: (title: string, afterLectureNumber: number | null) => void;
};

const lectureLabel = (lecture: PlanLectureDemo) =>
  `Lecture ${lecture.number} · ${lecture.title}`;

const AddLectureModal = ({
  visible,
  chapterTitle,
  lectures,
  onClose,
  onSave,
}: Props) => {
  const [title, setTitle] = useState('');
  const [afterLectureNumber, setAfterLectureNumber] = useState(START_OF_CHAPTER);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const keyboardStyle = useKeyboardDownNudge(visible);

  useEffect(() => {
    if (!visible) return;
    setTitle('');
    setDropdownOpen(false);
    setAfterLectureNumber(START_OF_CHAPTER);
  }, [visible]);

  const selectedLecture = lectures.find(
    (lecture) => lecture.number === afterLectureNumber,
  );
  const selectedLabel =
    afterLectureNumber === START_OF_CHAPTER || !selectedLecture
      ? 'Start of chapter'
      : lectureLabel(selectedLecture);

  const dropdownOptions = useMemo(
    () => [
      { key: 'start', value: START_OF_CHAPTER, label: 'Start of chapter' },
      ...lectures.map((lecture) => ({
        key: String(lecture.number),
        value: lecture.number,
        label: lectureLabel(lecture),
      })),
    ],
    [lectures],
  );

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={[styles.modal, keyboardStyle]}>
          <View style={styles.header}>
            <View style={styles.headerInner}>
              <Text style={styles.title}>Add a lecture</Text>
              <Text style={styles.subtitle}>{chapterTitle}</Text>
            </View>
            <Pressable style={styles.close} onPress={onClose} hitSlop={8}>
              <SvgLoader
                svgFilePath="timelinePopupClose"
                width={14}
                height={14}
                color="#1F1E1C"
              />
            </Pressable>
          </View>

          <View style={styles.body}>
            <View style={styles.fieldBlock}>
              <Text style={styles.fieldLabel}>Title</Text>
              <TextInput
                style={styles.titleInput}
                value={title}
                onChangeText={setTitle}
                placeholder="Add title"
                placeholderTextColor="#B5B2AA"
                selectionColor="#1F1E1C"
              />
            </View>

            <View style={[styles.fieldBlock, styles.topicsBlock]}>
              <Text style={styles.fieldLabel}>Topics it covers</Text>
              <View style={styles.addTopicBox}>
                <Text style={styles.addTopicText}>+ Add a topic</Text>
              </View>
            </View>

            <View style={styles.fieldBlock}>
              <Text style={styles.fieldLabel}>Goes after</Text>
              <Pressable
                style={[styles.titleInput, styles.goesAfterInput]}
                onPress={() => setDropdownOpen((open) => !open)}
              >
                <Text style={styles.goesAfterText} numberOfLines={1}>
                  {selectedLabel}
                </Text>
                <View style={dropdownOpen ? styles.arrowOpen : undefined}>
                  <SvgLoader
                    svgFilePath="classDetailDownArrow"
                    width={20}
                    height={20}
                    color="#1F1E1C"
                  />
                </View>
              </Pressable>

              {dropdownOpen ? (
                <View style={styles.dropdown}>
                  <FlatList
                    data={dropdownOptions}
                    keyExtractor={(item) => item.key}
                    style={styles.dropdownList}
                    nestedScrollEnabled
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => (
                      <Pressable
                        style={[
                          styles.dropdownItem,
                          afterLectureNumber === item.value &&
                            styles.dropdownItemOn,
                        ]}
                        onPress={() => {
                          setAfterLectureNumber(item.value);
                          setDropdownOpen(false);
                        }}
                      >
                        <Text style={styles.dropdownItemText} numberOfLines={1}>
                          {item.label}
                        </Text>
                      </Pressable>
                    )}
                  />
                </View>
              ) : (
                <Text style={styles.goesAfterHintText}>
                  Later lectures move back one class.
                </Text>
              )}
            </View>
          </View>

          <View style={styles.dividerSlot}>
            <View style={styles.divider} />
          </View>

          <View style={styles.footer}>
            <Pressable
              style={[styles.button, styles.buttonSecondary]}
              onPress={onClose}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </Pressable>
            <Pressable
              style={[styles.button, styles.buttonPrimary]}
              onPress={() =>
                onSave(
                  title.trim(),
                  afterLectureNumber === START_OF_CHAPTER
                    ? null
                    : afterLectureNumber,
                )
              }
            >
              <Text style={[styles.buttonText, styles.buttonPrimaryText]}>
                Add lecture
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(26, 26, 26, 0.45)',
  },
  modal: {
    width: MODAL_WIDTH,
    height: MODAL_HEIGHT,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    padding: 20,
  },
  header: {
    height: 72,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  headerInner: {
    flex: 1,
    height: 48,
    justifyContent: 'center',
    gap: 4,
  },
  close: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  body: {
    gap: 8,
  },
  fieldBlock: {
    gap: 8,
  },
  topicsBlock: {
    marginTop: 8,
  },
  fieldLabel: {
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#4A4844',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  titleInput: {
    height: 52,
    borderWidth: 1,
    borderColor: '#1F1E1C',
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  goesAfterInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  goesAfterText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  arrowOpen: {
    transform: [{ rotate: '180deg' }],
  },
  dropdown: {
    marginTop: -4,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderRadius: 12,
    overflow: 'hidden',
  },
  dropdownList: {
    height: DROPDOWN_ROW_HEIGHT * DROPDOWN_VISIBLE_ROWS,
  },
  dropdownItem: {
    height: DROPDOWN_ROW_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  dropdownItemOn: {
    backgroundColor: '#F6F5F1',
  },
  dropdownItemText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  goesAfterHintText: {
    height: 20,
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  addTopicBox: {
    alignSelf: 'flex-start',
    height: 32,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderStyle: 'dashed',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  addTopicText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#8A8880',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  dividerSlot: {
    flex: 1,
    justifyContent: 'center',
  },
  divider: {
    height: 1,
    marginHorizontal: -20,
    backgroundColor: '#D9D7D0',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 8,
  },
  button: {
    width: 82,
    height: 40,
    backgroundColor: '#1F1E1C',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSecondary: {
    backgroundColor: '#ECEAE4',
  },
  buttonPrimary: {
    width: 113,
  },
  buttonText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  buttonPrimaryText: {
    color: '#FFFFFF',
  },
});

export default AddLectureModal;
