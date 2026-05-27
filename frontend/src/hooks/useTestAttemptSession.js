import { useCallback, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useApp } from "@/context/AppContext";
import { useProgress } from "@/context/ProgressContext";
import { pickLocalized } from "@/lib/i18n";
import {
  getAssessment,
  getQuestionCorrectAnswer,
  computeAssessmentScore,
} from "@/lib/assessments";
import { getModuleById } from "@/lib/courseProgress";

const EMPTY_SESSION = {
  currentQuestionId: null,
  answers: {},
  revealed: {},
  submitted: false,
  score: null,
};

const EMPTY_QUESTIONS = [];

export function useTestAttemptSession(courseId, testId) {
  const navigate = useNavigate();
  const { t, lang, l } = useApp();
  const assessment = useMemo(() => {
    if (!testId) return null;
    try {
      return getAssessment(testId);
    } catch {
      return null;
    }
  }, [testId]);

  const {
    getTestSession,
    getTestQuestionsState,
    setTestAnswer,
    revealTestAnswer,
    goToTestQuestion,
    clearCurrentTestAnswer,
    submitTest,
    canAccessTest,
  } = useProgress();

  useEffect(() => {
    if (!testId || !assessment) {
      navigate(`/course/${courseId}`, { replace: true });
      return;
    }
    if (!canAccessTest(courseId, testId)) {
      toast.message(t("finishAssessmentGate"));
      navigate(`/course/${courseId}`, { replace: true });
    }
  }, [courseId, testId, assessment, canAccessTest, navigate, t]);

  const session =
    testId && assessment ? getTestSession(courseId, testId) : EMPTY_SESSION;

  const questions = useMemo(() => {
    if (!testId || !assessment) return EMPTY_QUESTIONS;
    return getTestQuestionsState(courseId, testId);
  }, [testId, assessment, courseId, getTestQuestionsState]);
  const currentQuestionId = session.currentQuestionId;
  const currentQuestion =
    questions.find((q) => q.id === currentQuestionId) ?? questions[0] ?? null;
  const selected =
    currentQuestionId != null ? session.answers[currentQuestionId] ?? null : null;
  const revealed =
    currentQuestionId != null ? Boolean(session.revealed[currentQuestionId]) : false;
  const correctAnswer =
    testId && currentQuestionId != null
      ? getQuestionCorrectAnswer(testId, currentQuestionId)
      : null;

  const totalCount = questions.length;
  const answeredCount = Object.keys(session.answers).length;
  const checkedCount = Object.keys(session.revealed).filter(
    (id) => session.revealed[id]
  ).length;
  const correctCount = questions.filter((q) => q.trackerStatus === "correct").length;
  const incorrectCount = questions.filter((q) => q.trackerStatus === "incorrect").length;
  const progressPercent = totalCount
    ? Math.round((checkedCount / totalCount) * 100)
    : 0;

  const trackerItems = useMemo(
    () =>
      questions.map((q) => ({
        id: q.id,
        number: q.number ?? questions.indexOf(q) + 1,
        label: t("questionN", { n: q.number ?? questions.indexOf(q) + 1 }),
        trackerStatus: q.trackerStatus,
      })),
    [questions, t]
  );

  const moduleTitle = assessment?.moduleId
    ? pickLocalized(getModuleById(assessment.moduleId), "title", lang) || ""
    : "";

  const goBack = useCallback(() => navigate(`/course/${courseId}`), [navigate, courseId]);

  const selectOption = useCallback(
    (optionId) => {
      if (!testId || currentQuestionId == null) return;
      setTestAnswer(courseId, testId, currentQuestionId, optionId);
    },
    [courseId, testId, currentQuestionId, setTestAnswer]
  );

  const handlePrevious = useCallback(() => {
    if (!testId) return;
    const idx = questions.findIndex((q) => q.id === currentQuestionId);
    if (idx > 0) goToTestQuestion(courseId, testId, questions[idx - 1].id);
  }, [courseId, testId, currentQuestionId, questions, goToTestQuestion]);

  const handleNext = useCallback(() => {
    if (!testId || !selected) {
      toast.message(t("selectAnswerFirst"));
      return;
    }
    if (!revealed) {
      revealTestAnswer(courseId, testId, currentQuestionId);
      const isCorrect = selected === correctAnswer;
      toast[isCorrect ? "success" : "error"](
        isCorrect ? t("correctAnswerToast") : t("incorrectAnswerToast")
      );
      return;
    }
    const idx = questions.findIndex((q) => q.id === currentQuestionId);
    if (idx < questions.length - 1) {
      goToTestQuestion(courseId, testId, questions[idx + 1].id);
    } else {
      toast.message(t("lastQuestionReady"));
    }
  }, [
    courseId,
    testId,
    currentQuestionId,
    selected,
    revealed,
    correctAnswer,
    revealTestAnswer,
    goToTestQuestion,
    questions,
    t,
  ]);

  const handleClear = useCallback(() => {
    if (!testId || currentQuestionId == null) return;
    clearCurrentTestAnswer(courseId, testId, currentQuestionId);
  }, [courseId, testId, currentQuestionId, clearCurrentTestAnswer]);

  const handleSubmit = useCallback(() => {
    if (!testId || !assessment) return;
    const unchecked = totalCount - checkedCount;
    if (unchecked > 0) {
      toast.warning(t("uncheckedWarning", { count: unchecked }));
    }
    const score = computeAssessmentScore(session, testId);
    submitTest(courseId, testId);
    const passed = score >= assessment.passingScore;
    const title = l(assessment, "title");
    toast[passed ? "success" : "error"](
      passed
        ? t("assessmentPassedToast", { title, score })
        : t("assessmentSubmittedToast", {
            title,
            score,
            pass: assessment.passingScore,
          })
    );
    goBack();
  }, [
    courseId,
    testId,
    submitTest,
    goBack,
    totalCount,
    checkedCount,
    assessment,
    session,
    t,
    l,
  ]);

  const optionClassName = useCallback(
    (optionId) => {
      const isSelected = selected === optionId;
      const isCorrectOption = optionId === correctAnswer;
      if (revealed) {
        if (isCorrectOption)
          return "border-brand-green bg-brand-green/15 ring-1 ring-brand-green";
        if (isSelected && !isCorrectOption)
          return "border-rose-400 bg-rose-50 ring-1 ring-rose-300";
        return "border-brand-gray-2 opacity-70";
      }
      if (isSelected) return "border-brand-green bg-brand-green/10";
      return "border-brand-gray-2 hover:border-brand-blue";
    },
    [selected, revealed, correctAnswer]
  );

  const jumpToQuestion = useCallback(
    (questionId) => {
      if (!testId) return;
      goToTestQuestion(courseId, testId, questionId);
    },
    [courseId, testId, goToTestQuestion]
  );

  const currentQuestionNumber =
    currentQuestion?.number ??
    (currentQuestionId
      ? questions.findIndex((q) => q.id === currentQuestionId) + 1
      : 0);

  return useMemo(
    () => ({
      assessment: assessment
        ? {
            ...assessment,
            title: l(assessment, "title"),
            subtitle: l(assessment, "subtitle"),
          }
        : { title: "", subtitle: "", passingScore: 70, moduleId: "" },
      questions,
      currentQuestion,
      currentQuestionId,
      currentQuestionNumber,
      selected,
      revealed,
      correctAnswer,
      answeredCount,
      checkedCount,
      correctCount,
      incorrectCount,
      totalCount,
      progressPercent,
      trackerItems,
      moduleTitle,
      goBack,
      selectOption,
      handlePrevious,
      handleNext,
      handleClear,
      handleSubmit,
      optionClassName,
      jumpToQuestion,
      canGoPrevious: questions.findIndex((q) => q.id === currentQuestionId) > 0,
      nextLabel: revealed ? t("nextQuestion") : t("checkAnswer"),
      isListenQuestion: currentQuestion?.type === "listen_mcq",
    }),
    [
      assessment,
      questions,
      currentQuestion,
      currentQuestionId,
      currentQuestionNumber,
      selected,
      revealed,
      correctAnswer,
      answeredCount,
      checkedCount,
      correctCount,
      incorrectCount,
      totalCount,
      progressPercent,
      trackerItems,
      moduleTitle,
      goBack,
      selectOption,
      handlePrevious,
      handleNext,
      handleClear,
      handleSubmit,
      optionClassName,
      jumpToQuestion,
      t,
      l,
    ]
  );
}
