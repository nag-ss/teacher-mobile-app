import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import SvgLoader from '@/utils/SvgLoader';
import { getClassSummaryForClass } from '@/demoData/overviewDemoData';

type Props = {
  classId: string;
};

const ClassSummary = ({ classId }: Props) => {
  const summary = getClassSummaryForClass(classId);

  return (
    <View style={styles.panel}>
      <View style={styles.body}>
        <View style={styles.title}>
          <SvgLoader
            svgFilePath="generateIcon"
            width={12}
            height={12}
            color="#21C17C"
          />
          <Text style={styles.titleText}>{summary.title}</Text>
        </View>
        <Text style={styles.summaryText}>
          {summary.segments.map((segment, index) =>
            segment.bold ? (
              <Text key={index} style={styles.summaryBold}>
                {segment.text}
              </Text>
            ) : (
              <Text key={index}>{segment.text}</Text>
            ),
          )}
        </Text>
      </View>
      <Pressable style={styles.button}>
        <SvgLoader
          svgFilePath="generateIcon"
          width={12}
          height={12}
          color="#21C17C"
        />
        <Text style={styles.buttonText}>{summary.actionLabel}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    gap: 24,
  },
  body: {
    gap: 8,
  },
  title: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  titleText: {
    fontSize: 16,
    lineHeight: 23,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_600SemiBold',
    includeFontPadding: false,
  },
  summaryText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  summaryBold: {
    fontFamily: 'Inter_700Bold',
  },
  button: {
    alignSelf: 'flex-start',
    height: 48,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  buttonText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
});

export default ClassSummary;
