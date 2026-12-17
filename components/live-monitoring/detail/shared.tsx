import { View, Text, StyleSheet, Pressable } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';

export const DetailHeader = ({ title, meta }: { title: string; meta: string }) => (
  <View style={styles.header}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.headerMeta}>{meta}</Text>
  </View>
);

export const SeeAllButton = ({ label, onPress }: { label: string; onPress?: () => void }) => (
  <Pressable style={[styles.seeAll, styles.outline]} onPress={onPress}>
    <Text style={styles.everyoneText}>{label}</Text>
    <SvgLoader svgFilePath="rightChevron" width={16} height={16} color="#1F1E1C" />
  </Pressable>
);

export const ResultGroup = ({
  label,
  tone,
  people,
  onPress,
}: {
  label: string;
  tone: 'top' | 'help';
  people: { name: string; score: string }[];
  onPress?: (person: { name: string; score: string }) => void;
}) => {
  const dotStyle = [styles.dot, tone === 'top' && styles.resultDotFull];
  const scoreColor = tone === 'top' ? styles.scoreFull : styles.scoreLow;
  return (
    <View style={styles.grow}>
      <View style={styles.resultName}>
        <View style={dotStyle} />
        <Text style={[styles.statusText, scoreColor]}>{label}</Text>
      </View>
      <View style={styles.groupNames}>
        {people.map((person) => (
          <Pressable key={person.name} style={styles.line} onPress={() => onPress?.(person)}>
            <View style={styles.resultName}>
              <View style={dotStyle} />
              <Text style={[styles.hint, styles.ink]}>{person.name}</Text>
            </View>
            <Text style={[styles.hint, styles.resultScore, scoreColor]}>{person.score}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

export const styles = StyleSheet.create({
  header: {
    height: 32,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_600SemiBold',
    includeFontPadding: false,
  },
  headerMeta: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  emptyCard: {
    width: 431,
    height: 128,
    backgroundColor: '#F6F5F1',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  stack: {
    gap: 12,
  },
  countBlock: {
    marginTop: 8,
    gap: 8,
  },
  resultsCount: {
    marginTop: 8,
    marginBottom: 8,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  scoreRow: {
    marginTop: 6,
  },
  count: {
    fontSize: 32,
    lineHeight: 32,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  track: {
    width: 431,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E6E4DE',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: '#1F1E1C',
  },
  hint: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  ink: {
    color: '#1F1E1C',
  },
  quizNote: {
    marginTop: 10,
  },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  filterRow: {
    marginTop: 12,
    gap: 12,
  },
  status: {
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D69A1E',
  },
  statusText: {
    flexShrink: 1,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.6,
    color: '#8A8880',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  everyone: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  everyoneText: {
    fontSize: 14,
    lineHeight: 18,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  everyoneArrow: {
    marginTop: 2,
  },
  chips: {
    marginTop: 4,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    height: 44,
    paddingHorizontal: 12,
    borderRadius: 22,
    backgroundColor: '#FBF2DF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailColumn: {
    width: 431,
    alignSelf: 'center',
  },
  grow: {
    flex: 1,
  },
  resultsLabel: {
    marginTop: 8,
  },
  results: {
    marginTop: 4,
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 24,
  },
  resultItem: {
    width: '50%',
    paddingRight: 16,
  },
  resultName: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flexShrink: 1,
  },
  resultDotFull: {
    backgroundColor: '#1E4FA6',
  },
  resultScore: {
    fontFamily: 'Inter_700Bold',
  },
  scoreFull: {
    color: '#1E4FA6',
  },
  scoreLow: {
    color: '#87590A',
  },
  quizActions: {
    marginTop: 'auto',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  actionBtn: {
    width: 212,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seeAllHalf: {
    flexDirection: 'row',
    gap: 4,
  },
  outline: {
    borderWidth: 1,
    borderColor: '#D9D7D0',
  },
  seeResults: {
    backgroundColor: '#1F1E1C',
  },
  whiteText: {
    color: '#FFFFFF',
  },
  seeAll: {
    width: 431,
    height: 48,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  sectionRow: {
    gap: 12,
    marginBottom: 8,
  },
  sectionTitle: {
    letterSpacing: 0,
  },
  tapHint: {
    height: 38,
    marginTop: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#D9D7D0',
    borderRadius: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tapHintText: {
    textAlign: 'center',
  },
  groups: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  groupNames: {
    marginTop: 12,
    gap: 16,
  },
});
