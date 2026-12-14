import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MathJaxSvg } from 'react-native-mathjax-html-to-svg';
import SvgLoader from '@/utils/SvgLoader';
import EditQuestionModal from '@/components/PrepClass/EditQuestionModal';
import { QUIZ_VIEW_QUESTION } from '@/demoData/quizViewDemoData';

const MathText = ({ content }: { content: string }) => (
  <View style={styles.mathInline}>
    {content.split(/(\\\([\s\S]+?\\\))/g).filter(Boolean).map((part, i) => {
      if (part.startsWith('\\(') && part.endsWith('\\)')) {
        return (
          <MathJaxSvg key={i} fontCache={true} fontSize={16} color="#1F1E1C">
            {part}
          </MathJaxSvg>
        );
      }
      return part.split(/(\s+)/).map((chunk, j) =>
        chunk ? (
          <Text key={`${i}-${j}`} style={styles.mathPlain}>
            {chunk}
          </Text>
        ) : null,
      );
    })}
  </View>
);

const EditPen = ({ size = 14 }: { size?: number }) => (
  <SvgLoader svgFilePath="editPen" width={size} height={size} color="#8A8880" />
);

type QuestionCardProps = {
  questionNumber?: number;
  typeLabel?: string;
  marks?: number;
};

const QuestionCard = ({
  questionNumber = 1,
  typeLabel = QUIZ_VIEW_QUESTION.typeLabel,
  marks = QUIZ_VIEW_QUESTION.marks,
}: QuestionCardProps) => {
  const [correctId, setCorrectId] = useState(QUIZ_VIEW_QUESTION.correctId);
  const [question, setQuestion] = useState(QUIZ_VIEW_QUESTION.question);
  const [showEditQuestion, setShowEditQuestion] = useState(false);
  const isEdited = question.trim() !== QUIZ_VIEW_QUESTION.question.trim();

  return (
    <View style={styles.content}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.questionTitle}>Question {questionNumber}</Text>
          <Text style={styles.typeLabel}>· {typeLabel}</Text>
          {isEdited && (
            <View style={styles.editedByYou}>
              <SvgLoader
                svgFilePath="editPen"
                width={12}
                height={12}
                color="#6F6C66"
              />
              <Text style={styles.editedByYouText}>Edited by you</Text>
            </View>
          )}
        </View>

        <View style={styles.headerRight}>
          <View style={styles.marksPill}>
            <Text style={styles.marksText}>{marks} marks</Text>
          </View>
          <Pressable style={[styles.actionBtn, { borderColor: '#ECEAE4' }]}>
            <SvgLoader
              svgFilePath="notificationIconSparkle"
              width={14}
              height={14}
              color="#21C17C"
            />
            <Text style={styles.regenText}>Regenerate</Text>
          </Pressable>
          <Pressable style={[styles.actionBtn, { borderColor: '#D9D7D0' }]}>
            <SvgLoader svgFilePath="bin" width={16} height={16} color="#E5484D" />
            <Text style={styles.deleteText}>Delete</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Question · tap to write or type</Text>
        <Pressable
          style={[styles.fieldBox, styles.questionBox]}
          onPress={() => setShowEditQuestion(true)}
        >
          <MathText content={question} />
          <Pressable
            style={styles.editIconTop}
            onPress={() => setShowEditQuestion(true)}
            hitSlop={8}
          >
            <EditPen />
          </Pressable>
        </Pressable>
      </View>

      <Pressable style={styles.addImageRow}>
        <SvgLoader svgFilePath="addImage" width={16} height={16} color="#4A4844" />
        <Text style={styles.addImageText}>Add an image</Text>
      </Pressable>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>
          Answers · tap one to edit · the dark one is right
        </Text>
        <View style={styles.optionsGrid}>
          {QUIZ_VIEW_QUESTION.options.map((option) => {
            const selected = option.id === correctId;
            return (
              <Pressable
                key={option.id}
                style={styles.optionRow}
                onPress={() => setCorrectId(option.id)}
              >
                <View style={[styles.radio, selected && styles.radioOn]}>
                  {selected ? (
                    <SvgLoader
                      svgFilePath="liveCorrect"
                      width={10}
                      height={8}
                      color="#FFFFFF"
                    />
                  ) : null}
                </View>
                <View style={[styles.optionCard, selected && styles.optionCardOn]}>
                  <MathText content={option.text} />
                  <View style={styles.editIcon}>
                    {selected ? (
                      <View style={styles.rightAnswerPill}>
                        <Text style={styles.rightAnswerText}>Right answer</Text>
                      </View>
                    ) : (
                      <EditPen size={12} />
                    )}
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>
        <Text style={styles.answersHint}>
          Tap a circle to choose the right answer · tap an answer to edit it
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>
          Why it’s right · students see this after the quiz
        </Text>
        <Pressable style={[styles.fieldBox, styles.explanationBox]}>
          <MathText content={QUIZ_VIEW_QUESTION.explanation} />
          <View style={styles.editIcon}>
            <EditPen />
          </View>
        </Pressable>
      </View>

      <EditQuestionModal
        show={showEditQuestion}
        question={question}
        questionNumber={questionNumber}
        typeLabel={typeLabel}
        onCancel={() => setShowEditQuestion(false)}
        onSave={setQuestion}
      />
    </View>
  );
};

export default QuestionCard;

const styles = StyleSheet.create({
  content: {
    width: 880,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flexShrink: 1,
  },
  questionTitle: {
    fontSize: 20,
    lineHeight: 24,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
    includeFontPadding: false,
  },
  typeLabel: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  editedByYou: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginLeft: 4,
  },
  editedByYouText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  marksPill: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  marksText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#4A4844',
    fontFamily: 'Inter_600SemiBold',
  },
  actionBtn: {
    height: 48,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
  },
  regenText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  deleteText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#E5484D',
    fontFamily: 'Inter_600SemiBold',
  },
  section: {
    gap: 8,
  },
  sectionLabel: {
    fontSize: 12,
    lineHeight: 16,
    color: '#4A4844',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  answersHint: {
    fontSize: 12,
    lineHeight: 16,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  mathInline: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    width: '100%',
  },
  mathPlain: {
    fontSize: 16,
    color: '#1F1E1C',
    fontFamily: 'Inter_400Regular',
    includeFontPadding: false,
  },
  fieldBox: {
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderRadius: 16,
    paddingLeft: 16,
    paddingRight: 36,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
  },
  questionBox: {
    minHeight: 89,
    paddingVertical: 16,
  },
  explanationBox: {
    minHeight: 52,
    paddingVertical: 14,
  },
  editIcon: {
    position: 'absolute',
    right: 10,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  editIconTop: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  addImageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
  },
  addImageText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4A4844',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  optionCard: {
    width: 400,
    minHeight: 53,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderRadius: 16,
    paddingVertical: 12,
    paddingLeft: 14,
    paddingRight: 28,
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  optionCardOn: {
    borderWidth: 2,
    borderColor: '#1F1E1C',
    paddingRight: 110,
  },
  rightAnswerPill: {
    height: 24,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: '#1F1E1C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightAnswerText: {
    color: '#FFFFFF',
    fontSize: 12,
    lineHeight: 16,
    fontFamily: 'Inter_600SemiBold',
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#D9D7D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOn: {
    backgroundColor: '#1F1E1C',
    borderColor: '#1F1E1C',
  },
});
