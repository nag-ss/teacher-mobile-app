import { useCallback, useLayoutEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Modal } from 'react-native';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import SvgLoader from '@/utils/SvgLoader';
import { SvgXml } from 'react-native-svg';

const PANEL_WIDTH = 500;
const OPEN_MS = 280;
const CLOSE_MS = 240;

const UPLOAD_ARROW_XML = `
<svg width="24" height="24" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M8 12.5V3.5M8 3.5L4.5 7M8 3.5L11.5 7" stroke="#6F6C66" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

const RECENT = [
  { name: 'Sign rules chart.pdf', meta: 'Downloads · 120 KB' },
  { name: 'Factorisation practice.pdf', meta: 'Documents · 340 KB' },
] as const;

const ease = (ms: number, easing = Easing.out(Easing.cubic)) => ({
  duration: ms,
  easing,
});

type UploadPdfPanelProps = {
  visible: boolean;
  onClose: () => void;
  onSelect?: (fileName: string) => void;
};

const UploadPdfPanel = ({ visible, onClose, onSelect }: UploadPdfPanelProps) => {
  const [active, setActive] = useState(false);
  const translateX = useSharedValue(PANEL_WIDTH);

  const finishClose = useCallback(() => {
    setActive(false);
    onClose();
  }, [onClose]);

  const animateClose = useCallback(() => {
    translateX.value = withTiming(
      PANEL_WIDTH,
      ease(CLOSE_MS, Easing.in(Easing.cubic)),
      (done) => {
        if (done) runOnJS(finishClose)();
      },
    );
  }, [finishClose, translateX]);

  useLayoutEffect(() => {
    if (visible) {
      setActive(true);
      translateX.value = withTiming(0, ease(OPEN_MS));
      return;
    }
    if (active) {
      translateX.value = PANEL_WIDTH;
      setActive(false);
    }
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  const panelStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: 1 - Math.min(1, translateX.value / PANEL_WIDTH),
  }));

  const pick = (fileName: string) => {
    onSelect?.(fileName);
    animateClose();
  };

  if (!active && !visible) return null;

  return (
    <Modal
      visible={active || visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={animateClose}
    >
      <View style={styles.overlay}>
        <Animated.View style={[styles.backdrop, backdropStyle]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={animateClose} />
        </Animated.View>

        <Animated.View style={[styles.panel, panelStyle]}>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={styles.title}>Upload a PDF</Text>
              <Text style={styles.muted}>From this tablet</Text>
            </View>
            <Pressable style={styles.close} onPress={animateClose} hitSlop={8}>
              <SvgLoader
                svgFilePath="timelinePopupClose"
                width={14}
                height={14}
                color="#8A8880"
              />
            </Pressable>
          </View>

          <View style={styles.body}>
            <Pressable
              style={styles.dropZone}
              onPress={() => pick('Uploaded document.pdf')}
            >
              <SvgXml xml={UPLOAD_ARROW_XML} width={24} height={24} />
              <Text style={styles.dropTitle}>Choose a PDF from this tablet</Text>
              <Text style={styles.dropHint}>You’ll see it before it’s sent</Text>
            </Pressable>

            <Text style={styles.recentLabel}>RECENT</Text>
            {RECENT.map((file, index) => (
              <Pressable
                key={file.name}
                style={[styles.row, index > 0 && styles.rowBorder]}
                onPress={() => pick(file.name)}
              >
                <SvgLoader
                  svgFilePath="sheet"
                  width={20}
                  height={20}
                  color="#4A4844"
                />
                <Text style={styles.fileName} numberOfLines={1}>
                  {file.name}
                </Text>
                <Text style={styles.fileMeta}>{file.meta}</Text>
              </Pressable>
            ))}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

export default UploadPdfPanel;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(31, 30, 28, 0.24)',
  },
  panel: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: PANEL_WIDTH,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 18,
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 20,
    lineHeight: 28,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  muted: {
    fontSize: 12,
    lineHeight: 16,
    color: '#8A8880',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  close: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    paddingHorizontal: 24,
  },
  dropZone: {
    height: 200,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#D9D7D0',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 28,
  },
  dropTitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  dropHint: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  recentLabel: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.6,
    color: '#8A8880',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 12,
  },
  rowBorder: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#EDEBE6',
  },
  fileName: {
    flex: 1,
    minWidth: 0,
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  fileMeta: {
    flexShrink: 0,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
});
