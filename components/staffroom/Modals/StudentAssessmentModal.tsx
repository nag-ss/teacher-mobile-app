import { View, Text, StyleSheet, Pressable, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import SvgLoader from '@/utils/SvgLoader';
import { ASSESSMENT_STUDENTS } from '@/demoData/assessmentsDemoData';

type Student = (typeof ASSESSMENT_STUDENTS.students)[number];

type Props = {
  student: Student;
  classTitle: string;
  onClose: () => void;
};

const StudentAssessmentModal = ({ student, classTitle, onClose }: Props) => {
  const navigation = useNavigation<any>();

  return (
    <Modal transparent visible animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={styles.modal}>
          <View style={styles.header}>
            <View>
              <Text style={styles.name}>{student.name}</Text>
              <Text style={styles.classTitle}>{classTitle}</Text>
            </View>
            <Pressable style={styles.close} onPress={onClose}>
              <SvgLoader
                svgFilePath="timelinePopupClose"
                width={14}
                height={14}
                color="#8A8880"
              />
            </Pressable>
          </View>

          <View style={styles.stats}>
            <View style={styles.avatar}>
              <Text style={styles.initials}>
                {student.name
                  .split(' ')
                  .map((part) => part[0])
                  .join('')}
              </Text>
            </View>
            <View>
              <Text style={styles.statLabel}>Average</Text>
              <Text style={styles.statValue}>{ASSESSMENT_STUDENTS.average}%</Text>
            </View>
            <View>
              <Text style={styles.statLabel}>Trend</Text>
              <Text style={styles.statValue}>{ASSESSMENT_STUDENTS.trend}</Text>
            </View>
            <View>
              <Text style={styles.statLabel}>Last quiz</Text>
              <Text style={styles.statValue}>
                {student.score}/{ASSESSMENT_STUDENTS.max}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.footer}>
            <Pressable style={[styles.btn, styles.closeBtn]} onPress={onClose}>
              <Text style={styles.btnText}>Close</Text>
            </Pressable>
            <Pressable
              style={[styles.btn, styles.openBtn]}
              onPress={() => {
                onClose();
                navigation.navigate('Analytics');
              }}
            >
              <Text style={[styles.btnText, styles.openBtnText]}>
                Open in Student 360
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
    width: 560,
    height: 272,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  name: {
    height: 28,
    fontSize: 20,
    lineHeight: 28,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  classTitle: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
  },
  close: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
    marginTop: 20,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontSize: 12,
    lineHeight: 16,
    color: '#4A4844',
    fontFamily: 'Inter_700Bold',
    includeFontPadding: false,
  },
  statLabel: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  statValue: {
    marginTop: 2,
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  divider: {
    marginTop: 'auto',
    height: 1,
    marginHorizontal: -24,
    backgroundColor: '#E4E2DC',
  },
  footer: {
    paddingTop: 16,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  btn: {
    height: 48,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtn: {
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  openBtn: {
    backgroundColor: '#1F1E1C',
  },
  btnText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  openBtnText: {
    color: '#FFFFFF',
  },
});

export default StudentAssessmentModal;
