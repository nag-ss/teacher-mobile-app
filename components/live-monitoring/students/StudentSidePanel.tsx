import { ReactNode, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { studentPanelStyles } from '@/components/live-monitoring/students/studentPanelStyles';
import NotebookPageModal from '@/components/live-monitoring/modals/NotebookPageModal';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

type StudentSidePanelProps = {
  student: { name: string; score: number } | null;
  meta: string;
  marksSuffix: string;
  submittedLabel: string;
  notebookLabel: string;
  student360Label: string;
  onClose: () => void;
  children?: ReactNode;
};

const StudentSidePanel = ({
  student,
  meta,
  marksSuffix,
  submittedLabel,
  notebookLabel,
  student360Label,
  onClose,
  children,
}: StudentSidePanelProps) => {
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
                  <Text style={[styles.meta, styles.muted, styles.regular]}>
                    {meta}
                  </Text>
                </View>
                <Pressable style={styles.close} onPress={onClose} hitSlop={8}>
                  <SvgLoader
                    svgFilePath="timelinePopupClose"
                    width={16}
                    height={16}
                    color={modalTokens.muted}
                  />
                </Pressable>
              </View>

              <View style={styles.scoreRow}>
                <Text style={styles.score}>{student.score}</Text>
                <Text style={styles.marks}>{marksSuffix}</Text>
                <Text style={[styles.text, styles.muted, styles.regular]}>
                  {submittedLabel}
                </Text>
              </View>

              {children}

              <View style={styles.divider} />
              <View style={styles.actions}>
                <Pressable
                  style={[styles.button, styles.notebook]}
                  onPress={() => setNotebookOpen(true)}
                >
                  <Text style={[styles.text, styles.ink, styles.semi]}>
                    {notebookLabel}
                  </Text>
                </Pressable>
                <Pressable style={[styles.button, styles.student360]}>
                  <Text style={[styles.text, styles.white, styles.semi]}>
                    {student360Label}
                  </Text>
                </Pressable>
              </View>
            </View>
          ) : null}
        </View>
      </Modal>
      <NotebookPageModal
        visible={notebookOpen && student != null}
        name={student?.name ?? ''}
        onClose={() => setNotebookOpen(false)}
      />
    </>
  );
};

export default StudentSidePanel;

const styles = StyleSheet.create({
  ...studentPanelStyles,
});
