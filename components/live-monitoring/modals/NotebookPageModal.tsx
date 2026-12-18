import { StyleSheet, View } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { LIVE_NOTEBOOK_PAGE } from '@/demoData/liveMonitoringDemoData';
import DocumentPreviewFrame from '@/components/class-activities/ui/DocumentPreviewFrame';
import {
  OutlineButton,
  PrimaryButton,
} from '@/components/class-activities/ui/ModalButtons';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

const NotebookPageModal = ({
  visible,
  name,
  onClose,
}: {
  visible: boolean;
  name: string;
  onClose: () => void;
}) => (
  <DocumentPreviewFrame
    visible={visible}
    title={`${name} ${LIVE_NOTEBOOK_PAGE.suffix}`}
    meta={LIVE_NOTEBOOK_PAGE.meta}
    onClose={onClose}
    footer={
      <View style={styles.actions}>
        <View style={styles.pageButtons}>
          <OutlineButton
            label={LIVE_NOTEBOOK_PAGE.prev}
            icon={
              <SvgLoader
                svgFilePath="notificationLeftArrow"
                width={7}
                height={10}
                color={modalTokens.ink}
              />
            }
          />
          <OutlineButton
            label={LIVE_NOTEBOOK_PAGE.next}
            style={styles.nextBtn}
            icon={
              <SvgLoader
                svgFilePath="notificationRightArrow"
                width={7}
                height={10}
                color={modalTokens.ink}
              />
            }
          />
        </View>
        <View style={styles.trailing}>
          <OutlineButton
            label={LIVE_NOTEBOOK_PAGE.student360}
            style={styles.softBorder}
          />
          <PrimaryButton label={LIVE_NOTEBOOK_PAGE.close} onPress={onClose} />
        </View>
      </View>
    }
  />
);

export default NotebookPageModal;

const styles = StyleSheet.create({
  actions: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pageButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  nextBtn: {
    flexDirection: 'row-reverse',
  },
  trailing: {
    flexDirection: 'row',
    gap: 12,
  },
  softBorder: {
    borderColor: modalTokens.borderSoft,
  },
});
