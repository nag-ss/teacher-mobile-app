import { useEffect, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import DocumentRegenerateModal from '@/components/live-monitoring/DocumentRegenerateModal';

type DocumentCheckModalProps = {
  visible: boolean;
  title: string;
  meta: string;
  showRegenerate?: boolean;
  onClose: () => void;
  onSend?: () => void;
  onRegenerate?: (note: string) => void;
};

const DocumentCheckModal = ({
  visible,
  title,
  meta,
  showRegenerate,
  onClose,
  onSend,
  onRegenerate,
}: DocumentCheckModalProps) => {
  const [showRegen, setShowRegen] = useState(false);
  const kindLabel = title.replace(/\.pdf$/i, '');

  useEffect(() => {
    if (!visible) setShowRegen(false);
  }, [visible]);

  return (
    <>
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
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.meta}>{meta}</Text>
              </View>
              <Pressable style={styles.close} onPress={onClose} hitSlop={8}>
                <SvgLoader
                  svgFilePath="timelinePopupClose"
                  width={16}
                  height={16}
                  color="#6F6C66"
                />
              </Pressable>
            </View>

            <View style={styles.page} />
            <View style={styles.divider} />

            <View style={styles.actions}>
              {showRegenerate ? (
                <Pressable
                  style={[styles.button, styles.outline, styles.regen]}
                  onPress={() => setShowRegen(true)}
                >
                  <SvgLoader
                    svgFilePath="notificationIconSparkle"
                    width={14}
                    height={14}
                    color="#21C17C"
                  />
                  <Text style={styles.btnText}>Regenerate</Text>
                </Pressable>
              ) : (
                <View />
              )}
              <View style={styles.trailing}>
                <Pressable
                  style={[styles.button, styles.outline, styles.closeBtn]}
                  onPress={onClose}
                >
                  <Text style={styles.btnText}>Close</Text>
                </Pressable>
                <Pressable style={[styles.button, styles.send]} onPress={onSend}>
                  <Text style={[styles.btnText, styles.sendText]}>
                    Send to 46 students
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      <DocumentRegenerateModal
        show={showRegen && visible}
        subtitle={`${kindLabel} · regenerate`}
        onCancel={() => setShowRegen(false)}
        onRegenerate={(note) => {
          setShowRegen(false);
          onRegenerate?.(note);
        }}
      />
    </>
  );
};

export default DocumentCheckModal;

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
  trailing: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  button: {
    height: 48,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  outline: {
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  regen: {
    paddingHorizontal: 16,
  },
  closeBtn: {
    width: 80,
  },
  send: {
    paddingHorizontal: 20,
    backgroundColor: '#1F1E1C',
  },
  btnText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  sendText: {
    color: '#FFFFFF',
  },
});
