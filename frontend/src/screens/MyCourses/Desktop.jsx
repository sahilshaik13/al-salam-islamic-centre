import React from "react";
import { useNavigate } from "react-router-dom";
import { PlayCircle, BookOpen, Heart, ArrowLeft } from "lucide-react";
import DashboardHeader from "@/components/DashboardHeader";
import { useApp } from "@/context/AppContext";
import { useProgress } from "@/context/ProgressContext";
import { communities, courseModules as courseModulesData } from "@/data/mockData";
import { pickLocalized } from "@/lib/i18n";

const accents = {
  green: { bg: "bg-brand-green", iconBg: "bg-brand-green", btn: "btn-pill green", barFill: "bg-brand-green" },
  pink: { bg: "bg-brand-pink", iconBg: "bg-brand-pink", btn: "btn-pill pink", barFill: "bg-brand-pink" },
  blue: { bg: "bg-brand-blue", iconBg: "bg-brand-blue", btn: "btn-pill blue", barFill: "bg-brand-blue" },
  peach: { bg: "bg-brand-peach", iconBg: "bg-brand-peach", btn: "btn-pill peach", barFill: "bg-brand-peach" },
};

function localizeContinueTitle(next, lang) {
  if (!next?.id) return "";
  const lesson = courseModulesData
    .flatMap((m) => m.lessons)
    .find((l) => l.id === next.id || l.assessmentId === next.id);
  return lesson ? pickLocalized(lesson, "title", lang) : next.title;
}

export default function MyCoursesDesktop() {
  const { t, l, lang, isRTL } = useApp();
  const { getCourseProgress, getContinueTarget } = useProgress();
  const navigate = useNavigate();

  return (
    <div className="page-surface min-h-screen flex flex-col bg-white" data-testid="my-courses-screen">
      <DashboardHeader />

      <main className="flex-grow max-w-[1400px] mx-auto w-full px-10 py-16">
        <div className="flex flex-row items-end justify-between gap-4 mb-12">
          <h1 className="font-display text-5xl text-brand-dark leading-tight">{t("myCoursesTitle")}</h1>
          <button
            data-testid="back-to-dashboard-link"
            onClick={() => navigate("/dashboard")}
            className="btn-pill ghost px-5 py-2 text-sm"
          >
            {isRTL ? <ArrowLeft size={14} className="rotate-180" /> : <ArrowLeft size={14} />}
            {t("backDashboard")}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-7 stagger">
          {communities.map((c) => {
            const a = accents[c.accent];
            const progress = getCourseProgress(c.id);
            const next = getContinueTarget(c.id);
            const nextTitle = localizeContinueTitle(next, lang);
            return (
              <article
                key={c.id}
                data-testid={`my-course-card-${c.id}`}
                className="bg-white rounded-[1.875em] p-8 shadow-sm border border-brand-gray-2 flex flex-col card-interactive"
              >
                <div className="flex gap-6 items-start mb-8">
                  <div className={`w-20 h-20 rounded-2xl ${a.iconBg} flex items-center justify-center shrink-0 text-brand-dark`}>
                    {c.icon === "arabic" ? (
                      <span className="text-3xl font-arabic font-bold">الله</span>
                    ) : c.icon === "heart" ? (
                      <Heart size={32} strokeWidth={1.6} />
                    ) : (
                      <BookOpen size={32} strokeWidth={1.6} />
                    )}
                  </div>
                  <div>
                    <span className={`inline-block px-3 py-1 ${a.iconBg} text-brand-dark text-[10px] font-bold uppercase tracking-wider rounded-full mb-3`}>
                      {c.category}
                    </span>
                    <h4 className="text-2xl font-bold text-brand-dark leading-tight">{l(c, "title")}</h4>
                    <p className="text-base text-brand-dark/75 mt-2">{l(c, "subtitle")}</p>
                    <p className="text-sm text-brand-dark/55 mt-2">{t("nextTitle", { title: nextTitle })}</p>
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="flex justify-between text-sm text-brand-dark font-medium mb-3 uppercase tracking-wide opacity-75">
                    <span>{t("moduleSteps", { completed: progress.completed, total: progress.total })}</span>
                    <span>{t("percentOf", { percent: progress.percent })}</span>
                  </div>
                  <div className="w-full bg-brand-gray-2 rounded-full h-2 mb-6 overflow-hidden">
                    <div className={`${a.barFill} h-2 rounded-full transition-all duration-700`} style={{ width: `${progress.percent}%` }} />
                  </div>
                  <button
                    data-testid={`resume-course-${c.id}-btn`}
                    onClick={() => navigate(`/course/${c.id}`)}
                    className={`${a.btn} w-full py-3 text-[15px]`}
                  >
                    <PlayCircle size={18} strokeWidth={1.7} /> {t("resumeCourse")}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
