import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { LIVE_QUIZ_END } from '@/demoData/liveMonitoringDemoData';

const EndQuizModal = ({
  visible,
  onCancel,
  onConfirm,
}: {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) => (
  <Modal
    animationType="fade"
    transparent
    visible={visible}
    statusBarTranslucent
    presentationStyle="overFullScreen"
    onRequestClose={onCancel}
  >
    <View style={styles.overlay}>
      <View style={styles.box}>
        <View style={styles.header}>
          <View style={styles.titleBlock}>
            <Text style={styles.title}>{LIVE_QUIZ_END.title}</Text>
            <Text style={styles.meta}>{LIVE_QUIZ_END.meta}</Text>
          </View>
          <Pressable style={styles.close} onPress={onCancel} hitSlop={8}>
            <SvgLoader svgFilePath="timelinePopupClose" width={16} height={16} color="#6F6C66" />
          </Pressable>
        </View>

        <Text style={styles.body}>{LIVE_QUIZ_END.body}</Text>

        <View style={styles.footer}>
          <View style={styles.divider} />
          <View style={styles.actions}>
            <Pressable style={[styles.button, styles.cancel]} onPress={onCancel}>
              <Text style={styles.cancelText}>{LIVE_QUIZ_END.cancelLabel}</Text>
            </Pressable>
            <Pressable style={[styles.button, styles.confirm]} onPress={onConfirm}>
              <Text style={styles.confirmText}>{LIVE_QUIZ_END.endLabel}</Text>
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
    width: 520,
    height: 248,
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
    gap: 8,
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
    height: 16,
    fontSize: 14,
    lineHeight: 16,
    color: '#6F6C66',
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
    marginTop: 16,
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  footer: {
    marginTop: 'auto',
  },
  divider: {
    height: 1,
    marginHorizontal: -24,
    backgroundColor: '#E6E4DE',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 16,
    marginBottom: 16,
  },
  button: {
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancel: {
    width: 82,
    borderWidth: 1,
    borderColor: '#E6E4DE',
  },
  confirm: {
    width: 93,
    backgroundColor: '#1F1E1C',
  },
  cancelText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  confirmText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
});

export default EndQuizModal;
