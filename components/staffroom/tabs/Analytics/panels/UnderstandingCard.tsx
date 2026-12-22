import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import SvgLoader from '@/utils/SvgLoader';
import { ANALYTICS_UNDERSTANDING } from '@/demoData/analyticsDemoData';

const CHART_HEIGHT = 92;
const CHART_PAD_Y = 12;

const getChartPaths = (values: number[], width: number) => {
  const min = Math.min(...values) - 0.25;
  const max = Math.max(...values) + 0.25;
  const step = width / (values.length - 1);

  const linePath = values
    .map((value, index) => {
      const x = index * step;
      const y =
        CHART_PAD_Y +
        (1 - (value - min) / (max - min)) * (CHART_HEIGHT - CHART_PAD_Y * 2);
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  return {
    linePath,
    fillPath: `${linePath} L ${width} ${CHART_HEIGHT} L 0 ${CHART_HEIGHT} Z`,
  };
};

const UnderstandingChart = ({
  values,
  lectures,
}: {
  values: number[];
  lectures: string[];
}) => {
  const [width, setWidth] = useState(0);
  const paths = width > 0 ? getChartPaths(values, width) : null;

  return (
    <View
      style={styles.chartBlock}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    >
      {paths ? (
        <Svg width={width} height={CHART_HEIGHT}>
          <Path d={paths.fillPath} fill="#F4F4F4" />
          <Path
            d={paths.linePath}
            stroke="#1F1E1C"
            strokeWidth={1.5}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      ) : null}

      <View style={styles.lectureRow}>
        {lectures.map((lecture) => (
          <Text key={lecture} style={styles.smallMuted}>
            {lecture}
          </Text>
        ))}
      </View>
    </View>
  );
};

const UnderstandingCard = () => {
  const { label, score, max, delta, meta, lectures, trend, metrics } =
    ANALYTICS_UNDERSTANDING;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{label}</Text>
        <Pressable style={styles.deepDive}>
          <Text style={styles.deepDiveText}>Deep dive</Text>
          <SvgLoader
            svgFilePath="rightChevron"
            width={16}
            height={16}
            color="#1F1E1C"
          />
        </Pressable>
      </View>

      <View style={styles.body}>
        <View style={styles.scoreBlock}>
          <View style={styles.scoreRow}>
            <Text style={styles.score}>{score}</Text>
            <Text style={styles.max}>{max}</Text>
          </View>
          <Text style={styles.delta}>↓ {delta}</Text>
          <Text style={styles.meta} numberOfLines={1}>
            {meta}
          </Text>
        </View>

        <UnderstandingChart values={trend} lectures={lectures} />
      </View>

      <View style={styles.metrics}>
        {metrics.map((metric, index) => (
          <View
            key={metric.label}
            style={[styles.metric, index > 0 && styles.metricNext]}
          >
            <Text style={styles.smallMuted}>{metric.label}</Text>
            <Text style={styles.metricValue}>{metric.value}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: {
    flex: 1,
    height: 16,
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  deepDive: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  deepDiveText: {
    height: 16,
    fontSize: 14,
    lineHeight: 16,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  body: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 16,
  },
  scoreBlock: {
    flexShrink: 0,
    paddingTop: 8,
    gap: 4,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
  },
  score: {
    height: 56,
    fontSize: 48,
    lineHeight: 56,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  max: {
    height: 24,
    fontSize: 16,
    lineHeight: 24,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  delta: {
    fontSize: 14,
    lineHeight: 20,
    color: '#87590A',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  meta: {
    fontSize: 12,
    lineHeight: 16,
    color: '#87590A',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  chartBlock: {
    flex: 1,
    minWidth: 0,
    gap: 8,
  },
  lectureRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  smallMuted: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  metrics: {
    flexDirection: 'row',
  },
  metric: {
    flex: 1,
    gap: 4,
  },
  metricNext: {
    paddingLeft: 16,
    borderLeftWidth: 1,
    borderLeftColor: '#E4E2DC',
  },
  metricValue: {
    fontSize: 16,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
});

export default UnderstandingCard;
