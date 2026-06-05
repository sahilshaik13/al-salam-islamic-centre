import React from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Heart, Globe, ChevronDown, PlayCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useProgress } from "@/context/ProgressContext";
import { courseModules, getDashboardCommunityCourses } from "@/data/mockData";
import { pickLocalized } from "@/lib/i18n";

const accentMap = {
  green: { iconBg: "bg-[#DAECB8]", chipBg: "bg-[#DAECB8]", barFill: "bg-[#DAECB8]", btn: "btn-pill green" },
  pink: { iconBg: "bg-[#FAD8DF]", chipBg: "bg-[#FAD8DF]", barFill: "bg-[#FAD8DF]", btn: "btn-pill pink" },
  blue: { iconBg: "bg-[#AEDBE1]", chipBg: "bg-[#AEDBE1]", barFill: "bg-[#AEDBE1]", btn: "btn-pill blue" },
  peach: { iconBg: "bg-[#F6D6C8]", chipBg: "bg-[#F6D6C8]", barFill: "bg-[#F6D6C8]", btn: "btn-pill peach" },
  neutral: { iconBg: "bg-[#E9EBF2]", chipBg: "bg-[#E9EBF2]", barFill: "bg-[#E9EBF2]", btn: "btn-pill ghost" },
};

const courseAccents = {
  green: { iconBg: "bg-brand-green", barFill: "bg-brand-green", btn: "btn-pill green" },
  pink: { iconBg: "bg-brand-pink", barFill: "bg-brand-pink", btn: "btn-pill pink" },
  blue: { iconBg: "bg-brand-blue", barFill: "bg-brand-blue", btn: "btn-pill blue" },
  peach: { iconBg: "bg-brand-peach", barFill: "bg-brand-peach", btn: "btn-pill peach" },
};

const iconMap = { "book-open": BookOpen, heart: Heart, globe: Globe, arabic: null, book: BookOpen };

function localizeContinueTitle(next, lang) {
  if (!next?.id) return "";
  const lesson = courseModules
    .flatMap((m) => m.lessons)
    .find((l) => l.id === next.id || l.assessmentId === next.id);
  return lesson ? pickLocalized(lesson, "title", lang) : next.title;
}

export default function DashboardCommunityCard({ community, expanded, onToggle, variant = "desktop" }) {
  const navigate = useNavigate();
  const { t, l, lang } = useApp();
  const { getCourseProgress, getContinueTarget } = useProgress();

  const accent = accentMap[community.accent] ?? accentMap.neutral;
  const Icon = iconMap[community.icon];
  const courses = getDashboardCommunityCourses(community.id);
  const isMobile = variant === "mobile";

  return (
    <div
      data-testid={`community-card-${community.id}`}
      className={
        isMobile
          ? "m-card bg-white border border-gray-100 shadow-sm overflow-hidden"
          : "bg-white rounded-[1.875em] border border-gray-100 shadow-sm overflow-hidden"
      }
    >
      <button
        type="button"
        data-testid={`community-toggle-${community.id}`}
        onClick={onToggle}
        aria-expanded={expanded}
        className={`w-full text-start transition-colors duration-300 hover:bg-brand-dark/[0.02] ${
          isMobile ? "p-0" : "p-6"
        }`}
      >
        <div className={`flex items-center ${isMobile ? "gap-2" : "gap-5"}`}>
          <div
            className={`${isMobile ? "w-9 h-9 rounded-lg" : "w-16 h-16 rounded-[1.5em]"} ${
              accent.iconBg
            } text-brand-dark flex items-center justify-center shrink-0`}
          >
            {community.icon === "arabic" ? (
              <span className={`font-arabic ${isMobile ? "text-sm" : "text-2xl"}`}>الله</span>
            ) : Icon ? (
              <Icon size={isMobile ? 18 : 28} strokeWidth={1.5} />
            ) : (
              <BookOpen size={isMobile ? 18 : 28} strokeWidth={1.5} />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <span
              className={`inline-block ${isMobile ? "px-1.5 py-0.5 text-[8px] mb-0.5" : "px-3 py-1 text-[10px] mb-2"} ${
                accent.chipBg
              } text-brand-dark font-bold uppercase tracking-wider rounded-full`}
            >
              {t("communityLabel")}
            </span>
            <h3
              className={`font-display text-brand-dark leading-tight truncate ${
                isMobile ? "m-title-card" : "text-2xl"
              }`}
            >
              {l(community, "title")}
            </h3>
          </div>
          <ChevronDown
            size={isMobile ? 16 : 20}
            strokeWidth={1.5}
            className={`text-brand-dark/40 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </div>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
        aria-hidden={!expanded}
      >
        <div className={`overflow-hidden min-h-0 ${expanded ? "" : "pointer-events-none"}`}>
          <div
            data-testid={`community-courses-${community.id}`}
            data-open={expanded}
            className={`community-dropdown-panel border-t border-gray-100 bg-[#faf9fb]/80 ${
              isMobile ? "px-3 pb-3 pt-2" : "px-6 pb-6 pt-4"
            }`}
          >
            <p
              className={`font-semibold uppercase tracking-wider text-brand-dark/45 ${
                isMobile ? "text-[9px] mb-2 px-1" : "text-[10px] mb-3"
              }`}
            >
              {t("activeCourses")}
            </p>
            <div className="community-courses-track" data-open={expanded}>
              {courses.map((course, index) => {
                const courseAccent = courseAccents[course.accent] ?? courseAccents.green;
                const progress = getCourseProgress(course.id);
                const next = getContinueTarget(course.id);
                const nextTitle = localizeContinueTitle(next, lang);
                const CourseIcon = iconMap[course.icon] ?? BookOpen;

                return (
                  <div
                    key={course.id}
                    data-testid={`community-course-${community.id}-${course.id}`}
                    className={`community-course-card flex flex-col bg-white border border-brand-gray-2/80 rounded-2xl ${
                      isMobile ? "p-3" : "p-4"
                    }`}
                    style={{ "--course-delay": `${index * 70}ms` }}
                  >
                    <div
                      className={`${isMobile ? "w-10 h-10 rounded-lg mb-2" : "w-12 h-12 rounded-xl mb-3"} ${
                        courseAccent.iconBg
                      } flex items-center justify-center shrink-0 text-brand-dark`}
                    >
                      {course.icon === "arabic" ? (
                        <span className={`font-arabic font-bold ${isMobile ? "text-sm" : "text-lg"}`}>الله</span>
                      ) : (
                        <CourseIcon size={isMobile ? 16 : 20} strokeWidth={1.6} />
                      )}
                    </div>

                    <h4 className={`font-bold text-brand-dark leading-tight ${isMobile ? "text-sm" : "text-base"}`}>
                      {l(course, "title")}
                    </h4>
                    <p className={`text-brand-dark/65 ${isMobile ? "text-xs mt-0.5" : "text-sm mt-1"}`}>
                      {l(course, "subtitle")}
                    </p>
                    {nextTitle && (
                      <p className={`text-brand-dark/50 line-clamp-2 ${isMobile ? "text-[10px] mt-1" : "text-xs mt-1.5"}`}>
                        {t("nextTitle", { title: nextTitle })}
                      </p>
                    )}

                    <div className="mt-auto pt-3">
                      <div
                        className={`flex justify-between text-brand-dark/55 uppercase tracking-wide ${
                          isMobile ? "text-[9px] mb-1" : "text-[10px] mb-1.5"
                        }`}
                      >
                        <span>{t("moduleSteps", { completed: progress.completed, total: progress.total })}</span>
                        <span>{t("percentOf", { percent: progress.percent })}</span>
                      </div>
                      <div
                        className={`w-full bg-brand-gray-2 rounded-full overflow-hidden ${
                          isMobile ? "h-1 mb-2" : "h-1.5 mb-3"
                        }`}
                      >
                        <div
                          className={`${courseAccent.barFill} h-full rounded-full transition-all duration-700`}
                          style={{ width: `${progress.percent}%` }}
                        />
                      </div>
                      <button
                        type="button"
                        data-testid={`resume-course-${community.id}-${course.id}-btn`}
                        onClick={() => navigate(`/course/${course.id}`)}
                        className={`${courseAccent.btn} ${isMobile ? "w-full py-2 text-xs" : "w-full py-2.5 text-sm"}`}
                      >
                        <PlayCircle size={isMobile ? 14 : 16} strokeWidth={1.7} /> {t("resumeCourse")}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
