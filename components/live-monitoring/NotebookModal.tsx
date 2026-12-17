import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { LIVE_NOTEBOOK_PAGE } from '@/demoData/liveMonitoringDemoData';

const NotebookModal = ({
  visible,
  name,
  onClose,
}: {
  visible: boolean;
  name: string;
  onClose: () => void;
}) => (
  <Modal
    animationType="fade"
    transparent
    visible={visible}
    statusBarTranslucent
    presentationStyle="overFullScreen"
    onRequestClose={onClose}
  >
    <View style={styles.overlay}>
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      <View style={styles.box}>
        <View style={styles.header}>
          <View style={styles.titleBlock}>
            <Text style={styles.title}>
              {name} {LIVE_NOTEBOOK_PAGE.suffix}
            </Text>
            <Text style={[styles.meta, styles.muted, styles.regular]}>{LIVE_NOTEBOOK_PAGE.meta}</Text>
          </View>
          <Pressable style={styles.close} onPress={onClose} hitSlop={8}>
            <SvgLoader svgFilePath="timelinePopupClose" width={16} height={16} color="#6F6C66" />
          </Pressable>
        </View>

        <View style={styles.page} />
        <View style={styles.divider} />

        <View style={styles.actions}>
          <View style={[styles.row, styles.pageButtons]}>
            <Pressable style={[styles.button, styles.row, styles.outline, styles.pageButton]}>
              <SvgLoader svgFilePath="notificationLeftArrow" width={7} height={10} color="#1F1E1C" />
              <Text style={[styles.text, styles.ink, styles.semi]}>{LIVE_NOTEBOOK_PAGE.prev}</Text>
            </Pressable>
            <Pressable style={[styles.button, styles.row, styles.outline, styles.pageButton]}>
              <Text style={[styles.text, styles.ink, styles.semi]}>{LIVE_NOTEBOOK_PAGE.next}</Text>
              <SvgLoader svgFilePath="notificationRightArrow" width={7} height={10} color="#1F1E1C" />
            </Pressable>
          </View>
          <View style={[styles.row, styles.trailing]}>
            <Pressable style={[styles.button, styles.outline, styles.student360]}>
              <Text style={[styles.text, styles.ink, styles.semi]}>{LIVE_NOTEBOOK_PAGE.student360}</Text>
            </Pressable>
            <Pressable style={[styles.button, styles.closeButton]} onPress={onClose}>
              <Text style={[styles.text, styles.white, styles.semi]}>{LIVE_NOTEBOOK_PAGE.close}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(26, 26, 26, 0.45)',
  },
  box: {
    width: 1000,
    height: 640,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    paddingTop: 24,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  titleBlock: {
    flex: 1,
    gap: 4,
  },
  title: {
    height: 28,
    fontSize: 20,
    lineHeight: 28,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  meta: {
    fontSize: 12,
    lineHeight: 16,
    includeFontPadding: false,
  },
  text: {
    fontSize: 14,
    lineHeight: 18,
    includeFontPadding: false,
  },
  ink: {
    color: '#1F1E1C',
  },
  muted: {
    color: '#6F6C66',
  },
  white: {
    color: '#FFFFFF',
  },
  regular: {
    fontFamily: 'Inter_400Regular',
  },
  semi: {
    fontFamily: 'Inter_600SemiBold',
  },
  close: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  page: {
    flex: 1,
    marginTop: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6E4DE',
  },
  divider: {
    height: 1,
    marginTop: 16,
    marginHorizontal: -24,
    backgroundColor: '#E6E4DE',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pageButtons: {
    gap: 8,
  },
  trailing: {
    gap: 12,
  },
  button: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outline: {
    borderWidth: 1,
    borderColor: '#E6E4DE',
  },
  pageButton: {
    width: 96,
    gap: 6,
  },
  student360: {
    width: 200,
  },
  closeButton: {
    width: 73,
    backgroundColor: '#1F1E1C',
  },
});

export default NotebookModal;
