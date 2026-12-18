import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { SvgXml } from 'react-native-svg';

export type DocumentSource = 'upload' | 'generate';

type AddDocumentModalProps = {
  show: boolean;
  subtitle?: string;
  onCancel?: () => void;
  onSelect?: (source: DocumentSource) => void;
};

const UPLOAD_ARROW_XML = `
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M8 12.5V3.5M8 3.5L4.5 7M8 3.5L11.5 7" stroke="#1F1E1C" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

const AddDocumentModal = ({
  show,
  subtitle = 'Live class · Splitting · signs',
  onCancel,
  onSelect,
}: AddDocumentModalProps) => {
  const select = (source: DocumentSource) => {
    onSelect?.(source);
    onCancel?.();
  };

  return (
    <Modal
      visible={show}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onCancel} />
        <View style={styles.box}>
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={styles.headerText}>
                <Text style={styles.title}>Add a document</Text>
                <Text style={styles.muted}>{subtitle}</Text>
              </View>
              <Pressable style={styles.close} onPress={onCancel} hitSlop={8}>
                <SvgLoader
                  svgFilePath="timelinePopupClose"
                  width={14}
                  height={14}
                  color="#8A8880"
                />
              </Pressable>
            </View>

            <View style={styles.cards}>
              <Pressable
                style={[styles.card, styles.cardLight]}
                onPress={() => select('upload')}
              >
                <View style={[styles.iconBox, styles.iconBoxLight]}>
                  <SvgXml xml={UPLOAD_ARROW_XML} width={16} height={16} />
                </View>
                <View>
                  <Text style={styles.cardTitle}>Upload a PDF</Text>
                  <Text style={styles.cardDesc}>Any PDF on this tablet</Text>
                </View>
              </Pressable>

              <Pressable
                style={[styles.card, styles.cardDark]}
                onPress={() => select('generate')}
              >
                <View style={[styles.iconBox, styles.iconBoxDark]}>
                  <SvgLoader
                    svgFilePath="generateIcon"
                    width={12}
                    height={12}
                    color="#A7F3D0"
                  />
                </View>
                <View>
                  <Text style={[styles.cardTitle, styles.cardTitleDark]}>
                    Generate with SuperSlate
                  </Text>
                  <Text style={[styles.cardDesc, styles.cardDescDark]}>
                    Written from this lecture in about a minute
                  </Text>
                </View>
              </Pressable>
            </View>

            <Text style={styles.hint}>
              Documents already made for this class are in The class list, each
              with its own Send.
            </Text>
          </View>

          <View style={styles.divider} />
          <View style={styles.footer}>
            <Pressable style={styles.cancel} onPress={onCancel}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default AddDocumentModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(26, 26, 26, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    width: 640,
    height: 440,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    padding: 24,
    paddingBottom: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  headerText: {
    flex: 1,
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
  },
  muted: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
  },
  cards: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  card: {
    width: 286,
    height: 200,
    borderRadius: 20,
    padding: 20,
    justifyContent: 'space-between',
  },
  cardLight: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E6E0',
  },
  cardDark: {
    backgroundColor: '#1F1E1C',
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxLight: {
    backgroundColor: '#F5F4F0',
  },
  iconBoxDark: {
    backgroundColor: '#2A2926',
  },
  cardTitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 2,
  },
  cardTitleDark: {
    color: '#FFFFFF',
  },
  cardDesc: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
  },
  cardDescDark: {
    color: '#B5B2AA',
  },
  hint: {
    marginTop: 20,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
  },
  divider: {
    height: 1,
    backgroundColor: '#E8E6E0',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  cancel: {
    width: 81,
    height: 47,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
});
