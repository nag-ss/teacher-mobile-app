import { FlatList, StyleSheet, Text, View } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { ASSESSMENT_CLASS_AVERAGE } from '@/demoData/assessmentsDemoData';

const ClassAverage = () => (
  <View style={styles.panel}>
    <View style={styles.summary}>
      <View>
        <Text style={styles.label}>{ASSESSMENT_CLASS_AVERAGE.label}</Text>
        <Text style={styles.average}>{ASSESSMENT_CLASS_AVERAGE.average}%</Text>
      </View>
      <View style={styles.bands}>
        <View style={styles.bandLabels}>
          {ASSESSMENT_CLASS_AVERAGE.bands.map((band, index) => (
            <Text
              key={band.label}
              style={[
                styles.bandLabel,
                { flex: band.flex },
                index === 1 && styles.bandLabelCenter,
                index === 2 && styles.bandLabelRight,
              ]}
            >
              {band.label}
            </Text>
          ))}
        </View>
        <View style={styles.bandBar}>
          {ASSESSMENT_CLASS_AVERAGE.bands.map((band) => (
            <View
              key={band.label}
              style={[
                styles.bandSegment,
                { flex: band.flex, backgroundColor: band.color },
              ]}
            />
          ))}
        </View>
      </View>
    </View>

    <View style={styles.insight}>
      <SvgLoader svgFilePath="generateIcon" width={10} height={10} color="#21C17C" />
      <Text style={styles.insightText}>{ASSESSMENT_CLASS_AVERAGE.insight}</Text>
    </View>

    <Text style={styles.section}>{ASSESSMENT_CLASS_AVERAGE.section}</Text>

    <FlatList
      style={styles.list}
      data={ASSESSMENT_CLASS_AVERAGE.questions}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <View style={styles.question}>
          <Text style={styles.questionLabel} numberOfLines={1}>
            {item.label}
          </Text>
          <View style={styles.qBar}>
            <View style={[styles.qFill, { width: `${item.pct}%` }]} />
          </View>
          <Text style={styles.qPct}>{item.pct}%</Text>
        </View>
      )}
    />
  </View>
);

export default ClassAverage;

const styles = StyleSheet.create({
  panel: {
    flex: 676,
    minWidth: 0,
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    overflow: 'hidden',
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 24,
  },
  label: {
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  average: {
    marginTop: 8,
    height: 40,
    fontSize: 32,
    lineHeight: 32,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  bands: {
    flex: 512,
    minWidth: 0,
    gap: 8,
    paddingBottom: 6,
  },
  bandLabels: {
    flexDirection: 'row',
    gap: 4,
  },
  bandLabel: {
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  bandLabelCenter: { textAlign: 'center' },
  bandLabelRight: { textAlign: 'right' },
  bandBar: {
    height: 8,
    flexDirection: 'row',
    gap: 4,
  },
  bandSegment: {
    borderRadius: 4,
  },
  insight: {
    marginTop: 16,
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#E7F6EE',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  insightText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 20,
    color: '#085041',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  section: {
    marginTop: 20,
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.6,
    color: '#8A8880',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  list: {
    flex: 1,
    minHeight: 0,
    maxHeight: 44 * 8 + 4,
    paddingTop: 4,
  },
  question: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E2DC',
  },
  questionLabel: {
    flex: 1,
    minWidth: 0,
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  qBar: {
    width: 276,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E8E6E0',
    overflow: 'hidden',
  },
  qFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: '#1F1E1C',
  },
  qPct: {
    width: 40,
    textAlign: 'right',
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
});
