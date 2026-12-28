import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import SvgLoader from '@/utils/SvgLoader';
import QuizSettingsModal from '@/components/PrepClass/QuizSettingsModal';
import QuestionCard from '@/components/PrepClass/QuestionCard';
import { getQuizMeta } from '@/components/PrepClass/quizMeta';
import Toast from '@/components/Toast/Toast';
import { useToastMessage } from '@/components/Toast/useToastMessage';
import { updatePrepItem } from '@/store/prepClassSlice';
import {
  addQuestion,
  deleteQuestion,
  selectOriginalQuestion,
  selectQuizView,
  selectSelectedQuestion,
  setSelectedQuestionIndex,
  updateQuestion,
} from '@/store/quizViewSlice';
import {
  isQuizQuestionEdited,
  isSubjectiveQuestion,
} from '@/demoData/quizViewDemoData';

const QuizView = () => {
  const navigation = useNavigation<any>();
  const { quizId, lectureKey } = useRoute<any>().params ?? {};
  const dispatch = useDispatch();
  const [showSettings, setShowSettings] = useState(false);
  const { toastMessage, showToast } = useToastMessage();
  // API: load the quiz with quizId, then dispatch setQuizView.
  const {
    header,
    meta,
    nav,
    settings,
    questions,
    originalQuestions,
    selectedIndex,
  } = useSelector(selectQuizView);
  const selectedQuestion = useSelector(selectSelectedQuestion);
  const originalQuestion = useSelector(selectOriginalQuestion);
  const minutesMatch = meta.metaText.match(/(\d+)\s*min/i);
  const minutes = minutesMatch ? Number(minutesMatch[1]) : 10;
  const quizMeta = getQuizMeta({
    objective: nav.objectiveCount,
    subjective: nav.subjectiveCount,
    difficulty: settings.difficulty,
    minutes,
  });
  const shownMeta = useRef(quizMeta);

  // Keep the quiz's row in the class list up to date with edits made here.
  useEffect(() => {
    if (shownMeta.current === quizMeta) return;
    shownMeta.current = quizMeta;
    if (!quizId || !lectureKey) return;
    dispatch(
      updatePrepItem({
        lectureKey,
        id: quizId,
        changes: { meta: quizMeta, minutes },
      }),
    );
  }, [dispatch, lectureKey, quizId, quizMeta, minutes]);

  const deleteSubtitle = `${header.title} · Splitting · signs`;
  const deletingSubjective = selectedQuestion
    ? isSubjectiveQuestion(selectedQuestion)
    : false;
  const nextObjective = Math.max(
    0,
    nav.objectiveCount - (deletingSubjective ? 0 : 1),
  );
  const nextSubjective = Math.max(
    0,
    nav.subjectiveCount - (deletingSubjective ? 1 : 0),
  );
  const deleteBody =
    nextSubjective > 0
      ? `The quiz becomes ${nextObjective} objective and ${nextSubjective} subjective, and ${Math.max(1, minutes - 1)} minutes.`
      : `The quiz becomes ${nextObjective} objective, and ${Math.max(1, minutes - 1)} minutes.`;

  const objectiveItems = questions
    .map((q, index) => ({ q, index }))
    .filter(({ q }) => !isSubjectiveQuestion(q));
  const subjectiveItems = questions
    .map((q, index) => ({ q, index }))
    .filter(({ q }) => isSubjectiveQuestion(q));

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
          <SvgLoader
            svgFilePath="classDetailBackArrow"
            width={22}
            height={22}
            color="#1F1E1C"
          />
        </Pressable>

        <View style={styles.titleBlock}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{header.title}</Text>
            <View style={styles.pill}>
              <Text style={styles.pillText}>{header.pillText}</Text>
            </View>
          </View>
          <Text style={styles.subtitle}>{header.subtitle}</Text>
        </View>

        <View style={styles.rightActions}>
          {/* API: show "Saved" here once edits reach the server. */}
          <Pressable style={styles.doneBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.doneBtnText}>Done</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.box}>
        {objectiveItems.map(({ index }, i) => {
          const selected = selectedIndex === index;
          const edited = isQuizQuestionEdited(
            questions[index],
            originalQuestions[index],
          );
          return (
            <Pressable
              key={`obj-${index}`}
              style={[styles.innerBox, selected && styles.innerBoxSelected]}
              onPress={() => dispatch(setSelectedQuestionIndex(index))}
            >
              <Text
                style={[
                  styles.innerBoxNumber,
                  selected && styles.innerBoxNumberSelected,
                ]}
              >
                {i + 1}
              </Text>
              {edited ? (
                <View
                  style={[styles.editDot, selected && styles.editDotSelected]}
                />
              ) : null}
            </Pressable>
          );
        })}
        <View style={styles.divider} />
        {subjectiveItems.map(({ index }, i) => {
          const selected = selectedIndex === index;
          const edited = isQuizQuestionEdited(
            questions[index],
            originalQuestions[index],
          );
          const n = objectiveItems.length + i + 1;
          return (
            <Pressable
              key={`sub-${index}`}
              style={[styles.dottedBox, selected && styles.dottedBoxSelected]}
              onPress={() => dispatch(setSelectedQuestionIndex(index))}
            >
              <Text
                style={[
                  styles.innerBoxNumber,
                  selected && styles.innerBoxNumberSelected,
                ]}
              >
                {n}
              </Text>
              {edited ? (
                <View
                  style={[styles.editDot, selected && styles.editDotSelected]}
                />
              ) : null}
            </Pressable>
          );
        })}
        <Pressable
          style={styles.dottedBox}
          onPress={() => dispatch(addQuestion({ typeLabel: 'Subjective' }))}
        >
          <SvgLoader svgFilePath="plus" width={16} height={16} color="#4A4844" />
        </Pressable>

        <View style={styles.rightMeta}>
          <Text style={styles.metaText}>{meta.metaText}</Text>
          <Pressable
            style={styles.settingsBtn}
            onPress={() => setShowSettings(true)}
          >
            <SvgLoader svgFilePath="editPen" width={16} height={16} color="#1F1E1C" />
            <Text style={styles.settingsText}>Settings</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.contentBox}>
        <ScrollView
          style={styles.contentScroll}
          contentContainerStyle={styles.contentBoxInner}
          showsVerticalScrollIndicator={false}
        >
          {selectedQuestion && originalQuestion ? (
            <QuestionCard
              key={`${selectedIndex}-${questions.length}-${selectedQuestion.question}`}
              questionNumber={
                isSubjectiveQuestion(selectedQuestion)
                  ? objectiveItems.length +
                    subjectiveItems.findIndex((item) => item.index === selectedIndex) +
                    1
                  : objectiveItems.findIndex((item) => item.index === selectedIndex) +
                    1
              }
              data={selectedQuestion}
              original={originalQuestion}
              deleteSubtitle={deleteSubtitle}
              deleteBody={deleteBody}
              onChange={(next) =>
                dispatch(
                  updateQuestion({ index: selectedIndex, question: next }),
                )
              }
              onDelete={() =>
                dispatch(deleteQuestion({ index: selectedIndex }))
              }
              onQuestionSaved={(questionNumber) =>
                showToast(`Question ${questionNumber} saved.`)
              }
              onQuestionDeleted={(questionNumber) => {
                const hasNext = questionNumber < questions.length;
                showToast(
                  hasNext
                    ? `Question ${questionNumber} deleted · question ${questionNumber + 1} is now ${questionNumber}.`
                    : `Question ${questionNumber} deleted.`,
                );
              }}
              onAnswerSaved={(answerNumber, becameRightAnswer) =>
                showToast(
                  becameRightAnswer
                    ? `Answer ${answerNumber} saved · it’s now the right answer.`
                    : `Answer ${answerNumber} saved.`,
                )
              }
              onRightAnswerChanged={(answerNumber) =>
                showToast(`Answer ${answerNumber} is now the right answer.`)
              }
            />
          ) : null}
        </ScrollView>
        <Toast message={toastMessage} width={440} />
      </View>

      <QuizSettingsModal
        show={showSettings}
        onCancel={() => setShowSettings(false)}
      />
    </View>
  );
};

export default QuizView;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E4E2DC',
    padding: 24,
    gap: 16,
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  backBtn: {
    width: 48,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    flex: 1,
    height: 48,
    justifyContent: 'center',
    gap: 2,
  },
  titleRow: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 24,
    lineHeight: 32,
    color: '#1F1E1C',
    fontFamily: 'Montserrat_700Bold',
  },
  pill: {
    height: 28,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
    color: '#8A8880',
    fontFamily: 'Inter_400Regular',
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  doneBtn: {
    width: 70,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#1F1E1C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneBtnText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
  },
  box: {
    height: 64,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
  },
  innerBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#F1EFEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerBoxSelected: {
    backgroundColor: '#1F1E1C',
  },
  innerBoxNumber: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  innerBoxNumberSelected: {
    color: '#FFFFFF',
  },
  editDot: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#6F6C66',
  },
  editDotSelected: {
    backgroundColor: '#FFFFFF',
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: '#E8E6E0',
  },
  dottedBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dottedBoxSelected: {
    backgroundColor: '#1F1E1C',
    borderColor: '#1F1E1C',
    borderStyle: 'solid',
  },
  rightMeta: {
    marginLeft: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  metaText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6F6C66',
    fontFamily: 'Inter_400Regular',
  },
  settingsBtn: {
    height: 40,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D9D7D0',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  settingsText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#1F1E1C',
    fontFamily: 'Inter_600SemiBold',
  },
  contentBox: {
    flex: 1,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  contentScroll: {
    flex: 1,
  },
  contentBoxInner: {
    alignItems: 'center',
    padding: 24,
  },
});
