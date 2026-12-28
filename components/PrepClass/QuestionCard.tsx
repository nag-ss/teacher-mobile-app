import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import { MathJaxSvg } from 'react-native-mathjax-html-to-svg';
import SvgLoader from '@/utils/SvgLoader';
import EditQuestionModal from '@/components/PrepClass/EditQuestionModal';
import EditAnswerModal from '@/components/PrepClass/EditAnswerModal';
import DeleteQuestionModal from '@/components/PrepClass/DeleteQuestionModal';
import {
  QUIZ_VIEW_QUESTIONS,
  QuizViewQuestionDemo,
  isQuizQuestionEdited,
  isSubjectiveQuestion,
} from '@/demoData/quizViewDemoData';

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

const EditPen = ({
  size = 14,
  color = '#8A8880',
}: {
  size?: number;
  color?: string;
}) => (
  <SvgLoader svgFilePath="editPen" width={size} height={size} color={color} />
);

type QuestionCardProps = {
  questionNumber?: number;
  data?: QuizViewQuestionDemo;
  original?: QuizViewQuestionDemo;
  deleteSubtitle?: string;
  deleteBody?: string;
  onChange?: (next: QuizViewQuestionDemo) => void;
  onDelete?: () => void;
  onQuestionSaved?: (questionNumber: number) => void;
  onQuestionDeleted?: (questionNumber: number) => void;
  /** `answerNumber` is undefined for subjective questions, which have one answer. */
  onAnswerSaved?: (
    answerNumber: number | undefined,
    becameRightAnswer: boolean,
  ) => void;
  onRightAnswerChanged?: (answerNumber: number) => void;
};

const QuestionCard = ({
  questionNumber = 1,
  data = QUIZ_VIEW_QUESTIONS[0],
  original = data,
  deleteSubtitle = 'Quiz · Splitting · signs',
  deleteBody,
  onChange,
  onDelete,
  onQuestionSaved,
  onQuestionDeleted,
  onAnswerSaved,
  onRightAnswerChanged,
}: QuestionCardProps) => {
  const [correctId, setCorrectId] = useState(data.correctId);
  const [question, setQuestion] = useState(data.question);
  const [options, setOptions] = useState(data.options);
  const [showEditQuestion, setShowEditQuestion] = useState(false);
  const [showDeleteQuestion, setShowDeleteQuestion] = useState(false);
  const [editAnswerId, setEditAnswerId] = useState<string | null>(null);
  const isEdited = isQuizQuestionEdited(
    { ...data, question, options, correctId },
    original,
  );
  const editAnswerIndex = editAnswerId
    ? options.findIndex((o) => o.id === editAnswerId)
    : -1;
  const editAnswer = editAnswerIndex >= 0 ? options[editAnswerIndex] : null;
  const { typeLabel, marks, explanation } = data;
  const isSubjective = isSubjectiveQuestion(data);
  const editAnswerNumber = isSubjective ? undefined : editAnswerIndex + 1;

  useEffect(() => {
    setCorrectId(data.correctId);
    setQuestion(data.question);
    setOptions(data.options);
    setShowEditQuestion(false);
    setShowDeleteQuestion(false);
    setEditAnswerId(null);
  }, [questionNumber, data.question, data.correctId, data.explanation]);

  const commit = (
    nextQuestion: string,
    nextOptions: QuizViewQuestionDemo['options'],
    nextCorrectId: string,
  ) => {
    onChange?.({
      ...data,
      question: nextQuestion,
      options: nextOptions,
      correctId: nextCorrectId,
    });
  };

  return (
    <View style={styles.content}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.questionTitle}>Question {questionNumber}</Text>
          <Text style={styles.typeLabel}>· {typeLabel}</Text>
          {isEdited && (
            <View style={styles.editedByYou}>
              <EditPen size={12} color="#6F6C66" />
              <Text style={styles.typeLabel}>Edited by you</Text>
            </View>
          )}
        </View>

        <View style={styles.headerRight}>
          <View style={styles.marksPill}>
            <Text style={styles.marksText}>{marks} marks</Text>
          </View>
          <Pressable style={[styles.actionBtn, styles.regenBtn]}>
            <SvgLoader
              svgFilePath="notificationIconSparkle"
              width={14}
              height={14}
              color="#21C17C"
            />
            <Text style={styles.regenText}>Regenerate</Text>
          </Pressable>
          <Pressable
            style={[styles.actionBtn, styles.deleteBtn]}
            onPress={() => setShowDeleteQuestion(true)}
          >
            <SvgLoader svgFilePath="bin" width={16} height={16} color="#E5484D" />
            <Text style={styles.deleteText}>Delete</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Question · tap to write or type</Text>
        <View style={[styles.fieldBox, styles.questionBox]}>
          <MathText content={question} />
          <Pressable
            style={styles.editIconTop}
            onPress={() => setShowEditQuestion(true)}
            hitSlop={12}
          >
            <EditPen />
          </Pressable>
        </View>
      </View>

      <Pressable style={styles.addImageRow}>
        <SvgLoader svgFilePath="addImage" width={16} height={16} color="#4A4844" />
        <Text style={styles.addImageText}>Add an image</Text>
      </Pressable>

      {isSubjective ? (
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Answer · tap to write or type</Text>
          <View style={[styles.fieldBox, styles.answerBox]}>
            <MathText content={options[0]?.text ?? ''} />
            <Pressable
              style={styles.editIconTop}
              onPress={() => setEditAnswerId(options[0]?.id ?? null)}
              hitSlop={12}
            >
              <EditPen />
            </Pressable>
          </View>
        </View>
      ) : (
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>
            Answers · tap one to edit · the dark one is right
          </Text>
          <View style={styles.optionsGrid}>
            {options.map((option, optionIndex) => {
              const selected = option.id === correctId;
              return (
                <View key={option.id} style={styles.optionRow}>
                  <Pressable
                    style={[styles.radio, selected && styles.radioOn]}
                    onPress={() => {
                      if (option.id === correctId) return;
                      setCorrectId(option.id);
                      commit(question, options, option.id);
                      onRightAnswerChanged?.(optionIndex + 1);
                    }}
                    hitSlop={8}
                  >
                    {selected ? (
                      <SvgLoader
                        svgFilePath="liveCorrect"
                        width={10}
                        height={8}
                        color="#FFFFFF"
                      />
                    ) : null}
                  </Pressable>
                  <View
                    style={[styles.optionCard, selected && styles.optionCardOn]}
                  >
                    <MathText content={option.text} />
                    <View style={[styles.editIcon, selected && styles.rightAnswerRow]}>
                      {selected ? (
                        <View style={styles.rightAnswerPill}>
                          <Text style={styles.rightAnswerText}>Right answer</Text>
                        </View>
                      ) : null}
                      <Pressable
                        onPress={() => setEditAnswerId(option.id)}
                        hitSlop={12}
                      >
                        <EditPen size={12} />
                      </Pressable>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
          <Text style={styles.answersHint}>
            Tap a circle to choose the right answer · tap an answer to edit it
          </Text>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>
          Why it’s right · students see this after the quiz
        </Text>
        <View style={[styles.fieldBox, styles.explanationBox]}>
          <MathText content={explanation} />
          <Pressable style={styles.editIcon} hitSlop={12}>
            <EditPen />
          </Pressable>
        </View>
      </View>

      <EditQuestionModal
        show={showEditQuestion}
        question={question}
        questionNumber={questionNumber}
        typeLabel={typeLabel}
        onCancel={() => setShowEditQuestion(false)}
        onSave={(next) => {
          setQuestion(next);
          commit(next, options, correctId);
          onQuestionSaved?.(questionNumber);
        }}
      />
      <EditAnswerModal
        show={editAnswer != null}
        answer={editAnswer?.text ?? ''}
        answerNumber={editAnswerNumber}
        question={question}
        questionNumber={questionNumber}
        isRightAnswer={editAnswer?.id === correctId}
        onCancel={() => setEditAnswerId(null)}
        onSave={(next, markAsRight) => {
          if (!editAnswer) return;
          const becameRightAnswer =
            markAsRight && editAnswer.id !== correctId;
          const nextOptions = options.map((o) =>
            o.id === editAnswer.id ? { ...o, text: next } : o,
          );
          const nextCorrectId = markAsRight ? editAnswer.id : correctId;
          setOptions(nextOptions);
          setCorrectId(nextCorrectId);
          commit(question, nextOptions, nextCorrectId);
          setEditAnswerId(null);
          onAnswerSaved?.(editAnswerNumber, becameRightAnswer);
        }}
      />
      <DeleteQuestionModal
        show={showDeleteQuestion}
        questionNumber={questionNumber}
        subtitle={deleteSubtitle}
        body={deleteBody}
        onCancel={() => setShowDeleteQuestion(false)}
        onDelete={() => {
          setShowDeleteQuestion(false);
          onQuestionDeleted?.(questionNumber);
          onDelete?.();
        }}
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
  regenBtn: {
    borderColor: '#ECEAE4',
  },
  deleteBtn: {
    borderColor: '#D9D7D0',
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
    fontFamily: Platform.OS === 'ios' ? 'Times New Roman' : 'serif',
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
  // Same height as the 4 answer boxes together: 2 rows of 53 and a gap of 12.
  answerBox: {
    minHeight: 118,
    paddingVertical: 16,
    justifyContent: 'flex-start',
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
    paddingRight: 130,
  },
  rightAnswerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
