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

export default function MyCoursesMobile() {
  const { t, l, lang, isRTL } = useApp();
  const { getCourseProgress, getContinueTarget } = useProgress();
  const navigate = useNavigate();

  return (
    <div className="page-surface bg-white" data-testid="my-courses-screen">
      <DashboardHeader />

      <main className="m-page w-full">
        <div className="m-stack mb-4">
          <h1 className="font-display m-title-page text-brand-dark">{t("myCoursesTitle")}</h1>
          <button
            data-testid="back-to-dashboard-link"
            onClick={() => navigate("/dashboard")}
            className="btn-pill ghost px-4 py-2 text-xs w-full"
          >
            {isRTL ? <ArrowLeft size={13} className="rotate-180" /> : <ArrowLeft size={13} />}
            {t("backDashboard")}
          </button>
        </div>

        <div className="space-y-5 stagger">
          {communities.map((c) => {
            const a = accents[c.accent];
            const progress = getCourseProgress(c.id);
            const next = getContinueTarget(c.id);
            const nextTitle = localizeContinueTitle(next, lang);
            return (
              <article
                key={c.id}
                data-testid={`my-course-card-${c.id}`}
                className="bg-white rounded-[1.35em] p-5 shadow-sm border border-brand-gray-2 flex flex-col"
              >
                <div className="flex gap-4 items-start mb-5">
                  <div className={`w-14 h-14 rounded-xl ${a.iconBg} flex items-center justify-center shrink-0 text-brand-dark`}>
                    {c.icon === "arabic" ? (
                      <span className="text-2xl font-arabic font-bold">الله</span>
                    ) : c.icon === "heart" ? (
                      <Heart size={24} strokeWidth={1.6} />
                    ) : (
                      <BookOpen size={24} strokeWidth={1.6} />
                    )}
                  </div>
                  <div>
                    <span className={`inline-block px-2 py-0.5 ${a.iconBg} text-brand-dark text-[9px] font-bold uppercase tracking-wider rounded-full mb-1`}>
                      {c.category}
                    </span>
                    <h4 className="text-lg font-bold text-brand-dark leading-tight">{l(c, "title")}</h4>
                    <p className="text-sm text-brand-dark/75 mt-1">{l(c, "subtitle")}</p>
                    <p className="text-xs text-brand-dark/55 mt-1 truncate">
                      {t("nextTitle", { title: nextTitle })}
                    </p>
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="flex justify-between text-xs text-brand-dark font-medium mb-2 uppercase tracking-wide opacity-75">
                    <span>{t("moduleSteps", { completed: progress.completed, total: progress.total })}</span>
                    <span>{t("percentOf", { percent: progress.percent })}</span>
                  </div>
                  <div className="w-full bg-brand-gray-2 rounded-full h-1.5 mb-4 overflow-hidden">
                    <div className={`${a.barFill} h-1.5 rounded-full transition-all duration-700`} style={{ width: `${progress.percent}%` }} />
                  </div>
                  <button
                    data-testid={`resume-course-${c.id}-btn`}
                    onClick={() => navigate(`/course/${c.id}`)}
                    className={`${a.btn} w-full py-2.5 text-sm`}
                  >
                    <PlayCircle size={16} strokeWidth={1.7} /> {t("resumeCourse")}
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
