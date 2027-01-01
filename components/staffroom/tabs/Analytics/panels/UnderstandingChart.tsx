import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import { type AnalyticsChapter } from '@/demoData/analyticsDemoData';

const SCORE_MAX = 10;
const Y_AXIS_WIDTH = 20;
const Y_TICKS = [10, 5, 0];
const Y_AXIS_EXTRA_HEIGHT = 8;
const X_LABEL_HEIGHT = 24;
const X_LABEL_WIDTH = 26;
const BAR_GAP = 4;
const Y_AXIS_TO_FIRST_BAR = 12;
const BAR_WIDTH_RATIO = 0.55;
const MAX_CHART_LECTURES = 25;

type Props = {
  chapter: AnalyticsChapter;
  selectedLecture: number | null;
  onSelectLecture: (lectureNumber: number | null) => void;
};

const UnderstandingChart = ({
  chapter,
  selectedLecture,
  onSelectLecture,
}: Props) => {
  const [plot, setPlot] = useState({ width: 0, height: 0 });
  const lectures = chapter.lectures.slice(0, MAX_CHART_LECTURES);
  const lectureCount = lectures.length;
  const plotReady =
    lectureCount > 0 &&
    plot.width > 0 &&
    plot.height > X_LABEL_HEIGHT + Y_AXIS_EXTRA_HEIGHT;
  const plotInner = Math.max(
    plot.width - Y_AXIS_TO_FIRST_BAR - X_LABEL_WIDTH / 2,
    0,
  );
  const barWidth = lectureCount
    ? ((plotInner - BAR_GAP * (lectureCount - 1)) / lectureCount) *
      BAR_WIDTH_RATIO
    : 0;
  const barSpacing =
    lectureCount > 1
      ? (plotInner - lectureCount * barWidth) / (lectureCount - 1)
      : BAR_GAP;
  const barStep = barWidth + barSpacing;
  const xAxisLength =
    Y_AXIS_TO_FIRST_BAR + lectureCount * barStep - barSpacing;
  const data = lectures.map((lecture) => {
    const selected = selectedLecture === lecture.number;
    const showLabel =
      lecture.number === 1 ||
      lecture.number === lectureCount ||
      lecture.number % 5 === 0 ||
      selected;

    return {
      value: Number(lecture.score),
      frontColor: selected ? '#1F1E1C' : '#C8C4BC',
      labelComponent: showLabel
        ? () => (
            <Text
              style={[styles.barLabel, selected && styles.barLabelSelected]}
            >
              {`L${lecture.number}`}
            </Text>
          )
        : undefined,
    };
  });

  return (
    <View style={styles.chartBlock}>
      <View style={styles.yAxis}>
        {Y_TICKS.map((tick) => (
          <Text key={tick} style={styles.yAxisText}>
            {tick}
          </Text>
        ))}
      </View>

      <View
        style={styles.plot}
        onLayout={(event) =>
          setPlot({
            width: event.nativeEvent.layout.width,
            height: event.nativeEvent.layout.height,
          })
        }
      >
        {plotReady ? (
          <>
            <BarChart
              data={data}
              width={plot.width}
              height={plot.height - X_LABEL_HEIGHT - Y_AXIS_EXTRA_HEIGHT}
              maxValue={SCORE_MAX}
              noOfSections={2}
              disableScroll
              disablePress
              hideRules
              hideYAxisText
              barWidth={barWidth}
              spacing={barSpacing}
              labelWidth={barWidth}
              xAxisLabelsHeight={16}
              labelsDistanceFromXaxis={4}
              barBorderTopLeftRadius={4}
              barBorderTopRightRadius={4}
              xAxisColor="#C8C4BC"
              yAxisColor="#C8C4BC"
              yAxisLabelWidth={0}
              yAxisExtraHeight={Y_AXIS_EXTRA_HEIGHT}
              initialSpacing={Y_AXIS_TO_FIRST_BAR}
              endSpacing={0}
              xAxisLength={xAxisLength}
            />
            {lectures.map((lecture, index) => (
              <Pressable
                key={lecture.number}
                style={[
                  styles.barHit,
                  {
                    left: Math.max(
                      0,
                      Y_AXIS_TO_FIRST_BAR + index * barStep - barSpacing / 2,
                    ),
                    width: barStep,
                  },
                ]}
                onPress={() =>
                  onSelectLecture(
                    selectedLecture === lecture.number ? null : lecture.number,
                  )
                }
              />
            ))}
          </>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  chartBlock: {
    flex: 1,
    minHeight: 0,
    marginTop: 8,
    overflow: 'visible',
    flexDirection: 'row',
  },
  yAxis: {
    width: Y_AXIS_WIDTH,
    height: '100%',
    paddingBottom: X_LABEL_HEIGHT,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  plot: {
    flex: 1,
    minWidth: 0,
    height: '100%',
    overflow: 'visible',
  },
  barHit: {
    position: 'absolute',
    top: 0,
    bottom: 0,
  },
  yAxisText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  barLabel: {
    width: X_LABEL_WIDTH,
    alignSelf: 'center',
    textAlign: 'center',
    fontSize: 10,
    lineHeight: 12,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  barLabelSelected: {
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
});

export default UnderstandingChart;
