import { StyleSheet, View } from 'react-native';
import { modalTokens } from '@/components/class-activities/ui/modalTokens';

const NotebookCheckContent = () => <View style={styles.page} />;

export default NotebookCheckContent;

const styles = StyleSheet.create({
  page: {
    flex: 1,
    marginTop: 16,
    marginBottom: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: modalTokens.borderSoft,
  },
});
