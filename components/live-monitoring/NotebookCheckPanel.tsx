import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { LIVE_NOTEBOOK_CHECK } from '@/demoData/liveMonitoringDemoData';
import NotebookModal from '@/components/live-monitoring/NotebookModal';
import { studentPanelStyles } from '@/components/live-monitoring/studentPanelStyles';

const NotebookCheckPanel = ({
  student,
  onClose,
}: {
  student: { name: string; score: number } | null;
  onClose: () => void;
}) => {
  const [notebookOpen, setNotebookOpen] = useState(false);

  return (
    <>
      <Modal
        animationType="fade"
        transparent
        visible={student != null}
        statusBarTranslucent
        presentationStyle="overFullScreen"
        onRequestClose={onClose}
      >
        <View style={styles.overlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
          {student ? (
            <View style={styles.panel}>
              <View style={styles.header}>
                <View style={styles.titleBlock}>
                  <Text style={styles.title}>{student.name}</Text>
                  <Text style={[styles.meta, styles.muted, styles.regular]}>{LIVE_NOTEBOOK_CHECK.check}</Text>
                </View>
                <Pressable style={styles.close} onPress={onClose} hitSlop={8}>
                  <SvgLoader svgFilePath="timelinePopupClose" width={16} height={16} color="#6F6C66" />
                </Pressable>
              </View>

              <View style={styles.scoreRow}>
                <Text style={styles.score}>{student.score}</Text>
                <Text style={styles.marks}>{LIVE_NOTEBOOK_CHECK.marksSuffix}</Text>
                <Text style={[styles.text, styles.muted, styles.regular]}>
                  {LIVE_NOTEBOOK_CHECK.kind} · {LIVE_NOTEBOOK_CHECK.submitted}
                </Text>
              </View>

              <View style={styles.page} />

              <View style={styles.divider} />
              <View style={styles.actions}>
                <Pressable style={[styles.button, styles.notebook]} onPress={() => setNotebookOpen(true)}>
                  <Text style={[styles.text, styles.ink, styles.semi]}>{LIVE_NOTEBOOK_CHECK.notebook}</Text>
                </Pressable>
                <Pressable style={[styles.button, styles.student360]}>
                  <Text style={[styles.text, styles.white, styles.semi]}>{LIVE_NOTEBOOK_CHECK.student360}</Text>
                </Pressable>
              </View>
            </View>
          ) : null}
        </View>
      </Modal>
      <NotebookModal
        visible={notebookOpen && student != null}
        name={student?.name ?? ''}
        onClose={() => setNotebookOpen(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  ...studentPanelStyles,
  page: {
    flex: 1,
    marginTop: 16,
    marginBottom: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6E4DE',
  },
});

export default NotebookCheckPanel;
