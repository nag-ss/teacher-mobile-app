import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import SvgLoader from '@/utils/SvgLoader';

export type AddActivityOption = 'quiz' | 'notebook' | 'document';

export type AddActivityAnchor = {
  x: number;
  y: number;
  height: number;
};

const OPTIONS: {
  id: AddActivityOption;
  label: string;
  icon: 'questionMark' | 'notebook' | 'document';
}[] = [
  { id: 'quiz', label: 'Quiz', icon: 'questionMark' },
  { id: 'notebook', label: 'Notebook Check', icon: 'notebook' },
  { id: 'document', label: 'Document', icon: 'document' },
];

const BOX_WIDTH = 280;
const BOX_HEIGHT = 150;
const POPUP_GAP = 8;

type AddActivityPopupProps = {
  show: boolean;
  anchor: AddActivityAnchor | null;
  onClose: () => void;
  onSelect: (option: AddActivityOption) => void;
};

const AddActivityPopup = ({
  show,
  anchor,
  onClose,
  onSelect,
}: AddActivityPopupProps) => {
  const { width: windowWidth } = useWindowDimensions();

  if (!show || !anchor) return null;

  const top = anchor.y - BOX_HEIGHT - POPUP_GAP;
  const left = Math.min(anchor.x, windowWidth - BOX_WIDTH - 12);

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={[styles.box, { top, left }]}>
          {OPTIONS.map((option) => (
            <Pressable
              key={option.id}
              style={styles.row}
              onPress={() => {
                onSelect(option.id);
                onClose();
              }}
            >
              <SvgLoader
                svgFilePath={option.icon}
                width={20}
                height={20}
                color="#4A4844"
              />
              <Text style={styles.label}>{option.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </Modal>
  );
};

export default AddActivityPopup;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
  },
  box: {
    position: 'absolute',
    width: BOX_WIDTH,
    height: BOX_HEIGHT,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 8,
    justifyContent: 'center',
    shadowColor: '#1F1E1C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  row: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});
