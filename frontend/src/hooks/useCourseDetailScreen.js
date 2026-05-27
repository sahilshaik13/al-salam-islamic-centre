import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useApp } from "@/context/AppContext";
import { useProgress } from "@/context/ProgressContext";
import { pickLocalized, courseTrackerSublabel } from "@/lib/i18n";
import { courseModules as courseModulesData } from "@/data/mockData";

export function useCourseDetailScreen(courseId) {
  const navigate = useNavigate();
  const { t, lang, l } = useApp();
  const {
    getModulesWithProgress,
    getCourseProgress,
    getContinueTarget,
    getCourseTrackerItems,
    canAccessLesson,
    canAccessTest,
  } = useProgress();

  const rawModules = getModulesWithProgress(courseId);
  const progress = getCourseProgress(courseId);
  const continueTarget = getContinueTarget(courseId);
  const rawTrackerItems = getCourseTrackerItems(courseId);

  const courseModules = useMemo(
    () =>
      rawModules.map((mod) => {
        const src = courseModulesData.find((m) => m.id === mod.id) ?? mod;
        const localizeLesson = (lesson) => {
          if (lesson.status === "test") {
            const assessmentTitle = lesson.assessmentTitle
              ? pickLocalized(
                  {
                    title: lesson.assessmentTitle,
                    titleAr: lesson.assessmentTitleAr,
                  },
                  "title",
                  lang
                )
              : l(lesson, "title");
            let testLabel = t("locked");
            if (lesson.testLabel?.includes("Passed")) {
              const score = lesson.testLabel.match(/\d+/)?.[0];
              testLabel = t("passedScore", { score: score ?? "0" });
            } else if (lesson.testLabel?.includes("Review")) {
              const score = lesson.testLabel.match(/\d+/)?.[0];
              testLabel = t("reviewScore", { score: score ?? "0" });
            } else if (lesson.testLabel?.includes("checked")) {
              const m = lesson.testLabel.match(/(\d+) of (\d+)/);
              testLabel = m
                ? t("checkedProgress", { checked: m[1], total: m[2] })
                : lesson.testLabel;
            } else if (lesson.testLabel?.includes("in progress")) {
              const m = lesson.testLabel.match(/(\d+) of (\d+)/);
              testLabel = m
                ? t("inProgressTest", { answered: m[1], total: m[2] })
                : lesson.testLabel;
            } else if (lesson.testLabel === "Finish module lessons first") {
              testLabel = t("finishModuleLessons");
            } else if (lesson.testLabel === "Complete previous module") {
              testLabel = t("completePrevModule");
            } else if (lesson.testLabel === "Ready — take assessment") {
              testLabel = t("readyAssessment");
            }
            return {
              ...lesson,
              title: l(lesson, "title"),
              assessmentTitle,
              assessmentSubtitle: lesson.assessmentSubtitle
                ? l({ subtitle: lesson.assessmentSubtitle, subtitleAr: lesson.assessmentSubtitleAr }, "subtitle")
                : undefined,
              testLabel,
            };
          }
          return { ...lesson, title: l(lesson, "title") };
        };
        return {
          ...mod,
          title: l(src, "title"),
          desc: pickLocalized(src, "desc", lang),
          lessons: mod.lessons.map(localizeLesson),
        };
      }),
    [rawModules, lang, l, t]
  );

  const trackerItems = useMemo(
    () =>
      rawTrackerItems.map((item) => {
        const src =
          item.type === "lesson"
            ? courseModules.flatMap((m) => m.lessons).find((lesson) => lesson.id === item.id)
            : courseModules
                .flatMap((m) => m.lessons)
                .find((lesson) => lesson.assessmentId === item.id || lesson.id === item.id);
        return {
          ...item,
          label: src ? l(src, "title") : item.label,
          sublabel: courseTrackerSublabel(item.trackerStatus, t),
        };
      }),
    [rawTrackerItems, courseModules, l, t]
  );

  const localizedContinueTarget = useMemo(() => {
    if (!continueTarget?.id) return continueTarget;
    const src =
      continueTarget.type === "lesson"
        ? courseModules.flatMap((m) => m.lessons).find((lesson) => lesson.id === continueTarget.id)
        : courseModules
            .flatMap((m) => m.lessons)
            .find((lesson) => lesson.assessmentId === continueTarget.id);
    return {
      ...continueTarget,
      title: src ? l(src, "title") : continueTarget.title,
    };
  }, [continueTarget, courseModules, l]);

  const activeModuleId =
    courseModules.find((m) => m.moduleStatus === "active")?.id ?? "m1";

  const [expanded, setExpanded] = useState({ [activeModuleId]: true });

  useEffect(() => {
    if (!activeModuleId) return;
    setExpanded((prev) => (prev[activeModuleId] ? prev : { ...prev, [activeModuleId]: true }));
  }, [activeModuleId]);

  const goLesson = useCallback(
    (lessonId) => {
      if (!canAccessLesson(courseId, lessonId)) {
        toast.message(t("unlockLessonToast"));
        return;
      }
      navigate(`/course/${courseId}/lesson/${lessonId}`);
    },
    [navigate, courseId, canAccessLesson, t]
  );

  const goTest = useCallback(
    (assessmentId) => {
      if (!canAccessTest(courseId, assessmentId)) {
        toast.message(t("finishLessonsToast"));
        return;
      }
      navigate(`/course/${courseId}/test/${assessmentId}`);
    },
    [navigate, courseId, canAccessTest, t]
  );

  const handleContinue = useCallback(() => {
    if (localizedContinueTarget.type === "test") goTest(localizedContinueTarget.id);
    else goLesson(localizedContinueTarget.id);
  }, [localizedContinueTarget, goTest, goLesson]);

  const continueLabel =
    localizedContinueTarget.type === "test"
      ? t("takeModuleAssessment")
      : localizedContinueTarget.title
        ? t("continueTo", { title: localizedContinueTarget.title })
        : t("startContinueCourse");

  return {
    courseModules,
    progress,
    continueTarget: localizedContinueTarget,
    trackerItems,
    expanded,
    setExpanded,
    goLesson,
    goTest,
    handleContinue,
    continueLabel,
    canAccessLesson: (lessonId) => canAccessLesson(courseId, lessonId),
    canAccessTest: (testId) => canAccessTest(courseId, testId),
  };
}
