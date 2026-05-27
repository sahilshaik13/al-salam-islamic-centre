import { useMemo } from "react";
import { findLessonById } from "@/lib/courseProgress";
import { pickLocalized } from "@/lib/i18n";

const LESSON_MATERIALS = {
  l3: {
    title: "Surah Al-Kahf (Ayat 1–20)",
    titleAr: "سورة الكهف (الآيات ١–٢٠)",
    sub: "PDF • 2.4 MB",
    subAr: "PDF • ٢٫٤ ميجابايت",
  },
  default: {
    title: "Lesson handout",
    titleAr: "ملحق الدرس",
    sub: "PDF • 2.4 MB",
    subAr: "PDF • ٢٫٤ ميجابايت",
  },
};

export function useLessonScreen(lessonId, lang) {
  return useMemo(() => {
    const found = lessonId ? findLessonById(lessonId) : null;
    const lesson = found?.lesson;
    const mod = found?.module;
    const materials = LESSON_MATERIALS[lessonId] ?? LESSON_MATERIALS.default;

    return {
      lessonTitle: lesson ? pickLocalized(lesson, "title", lang) : "",
      moduleChip: mod ? pickLocalized(mod, "title", lang) : "",
      materialTitle: pickLocalized(materials, "title", lang),
      materialSub: pickLocalized(materials, "sub", lang),
    };
  }, [lessonId, lang]);
}
