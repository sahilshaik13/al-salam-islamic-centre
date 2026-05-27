import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Users,
  BookOpen,
  ChevronDown,
} from "lucide-react";
import DashboardHeader from "@/components/DashboardHeader";
import { useApp } from "@/context/AppContext";
import { getLiveClassDisplay } from "@/lib/liveClassI18n";
import { useLiveClassFilter } from "./useLiveClassFilter";

const FILTER_KEYS = {
  all: "allClasses",
  today: "today",
  thisWeek: "thisWeek",
  next7Days: "next7",
};

const iconBgByAccent = {
  green: "bg-brand-green/40 text-brand-dark",
  blue: "bg-brand-blue/40 text-brand-dark",
  pink: "bg-brand-pink/50 text-brand-dark",
  peach: "bg-brand-peach/40 text-brand-dark",
};

export default function LiveClassesDesktop() {
  const navigate = useNavigate();
  const { t, lang, isRTL } = useApp();
  const { filter, setFilter, filters, hero, listed, activeFilter, isEmpty } = useLiveClassFilter();

  return (
    <div className="page-surface min-h-screen flex flex-col bg-[#faf9fb]" data-testid="live-classes-screen">
      <DashboardHeader />

      <main className="max-w-[1200px] mx-auto w-full px-10 py-10 flex flex-col items-center">
        <div className="flex flex-row items-center justify-between mb-8 gap-4 w-full">
          <div>
            <a
              href="/dashboard"
              data-testid="live-classes-home-link"
              onClick={(e) => {
                e.preventDefault();
                navigate("/dashboard");
              }}
              className="inline-flex items-center gap-2 text-sm text-brand-dark/60 hover:text-brand-dark mb-2 font-medium nav-link"
            >
              {t("home")}
            </a>
            <h1 className="font-display text-5xl text-brand-dark uppercase tracking-tight mb-2">
              {t("liveClassesPageTitle")}
            </h1>
            <p className="text-brand-dark/55 max-w-md">{t("liveClassesDescPage")}</p>
          </div>
          <button
            data-testid="back-to-dashboard-btn"
            onClick={() => navigate("/dashboard")}
            className="btn-pill ghost py-2.5 px-5 text-sm"
          >
            {isRTL ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
            {t("backDashboard")}
          </button>
        </div>

        <div className="flex gap-3 mb-8 justify-center w-full flex-wrap" data-testid="live-class-filters">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              data-testid={`live-filter-${f.key}`}
              onClick={() => setFilter(f.key)}
              className={`btn-pill py-2 px-5 text-sm font-medium whitespace-nowrap ${
                filter === f.key ? "green" : "ghost"
              }`}
            >
              {t(FILTER_KEYS[f.key] ?? f.key)}
            </button>
          ))}
        </div>

        <div className="w-full space-y-8">
          {hero && <HeroCard session={hero} t={t} lang={lang} />}

          <div>
            <h3 className="text-xl text-brand-dark mb-1 font-display">
              {hero ? t("moreInView") : t(FILTER_KEYS[activeFilter?.key] ?? "classesLabel")}
            </h3>
            <p className="text-sm text-brand-dark/55 mb-4">
              {t("classesScheduled", { count: listed.length })}
            </p>

            {isEmpty ? (
              <div
                className="bg-white rounded-2xl border border-brand-gray-2/60 p-10 text-center text-brand-dark/55"
                data-testid="live-classes-empty"
              >
                {t("noClassesInPeriod")}
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm p-2 border border-brand-gray-2/60">
                <div className="space-y-2">
                  {listed.map((u) => (
                    <UpcomingItem key={u.id} u={u} t={t} lang={lang} />
                  ))}
                </div>
                <div className="mt-4 text-center pb-2">
                  <button type="button" className="btn-pill ghost py-2 px-5 text-sm">
                    {t("viewAllScheduled")}
                    <ChevronDown size={14} strokeWidth={1.7} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function HeroCard({ session, t, lang }) {
  const d = getLiveClassDisplay(session, lang);

  return (
    <div
      className="bg-white rounded-2xl p-7 shadow-sm relative overflow-hidden border border-brand-gray-2/60 card-interactive"
      data-testid="today-live-card"
    >
      <div className="absolute bottom-0 end-0 w-32 h-32 bg-brand-green/30 rounded-tl-full opacity-50 z-0" />
      <div className="relative">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-bold tracking-wider text-brand-dark/55 uppercase">
            {session.isLive ? t("todayLive") : t("featuredClass")}
          </span>
          {session.isLive && <span className="chip pink text-[10px] font-bold">{t("live")}</span>}
        </div>
        <h2 className="text-2xl text-brand-dark mb-6 font-display">{d.title}</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <img src={session.teacherAvatar} alt={t("teacherAlt")} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <div className="font-medium text-brand-dark">{d.teacher}</div>
                <div className="text-sm text-brand-dark/55">{d.teacherRole}</div>
              </div>
            </div>
            <div className="space-y-3 pt-2">
              <InfoRow icon={Calendar} title={d.date} sub={d.dateLong} />
              <InfoRow icon={Clock} title={session.time} sub={t("omanTime")} />
              <InfoRow icon={Users} title={String(session.studentsJoining)} sub={t("studentsJoining")} />
            </div>
          </div>

          <div className="flex flex-col gap-3 justify-center">
            <button
              type="button"
              data-testid="hero-join-class-btn"
              className="w-full py-3 px-4 bg-[#DAECB8] hover:bg-[#FAD8DF] text-brand-dark rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-700 ease"
            >
              {t("joinClass")}
              <ArrowRight size={15} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              className="w-full py-3 px-4 bg-white border border-brand-gray-2 hover:bg-brand-surface-soft/60 text-brand-dark rounded-xl font-medium flex items-center justify-center gap-2 transition-colors duration-500"
            >
              <Calendar size={15} strokeWidth={1.6} />
              {t("addCalendar")}
            </button>
            <button
              type="button"
              className="w-full py-3 px-4 bg-white border border-brand-gray-2 hover:bg-brand-surface-soft/60 text-brand-dark rounded-xl font-medium flex items-center justify-center gap-2 transition-colors duration-500"
            >
              {t("viewClassDetails")}
              <ArrowRight size={15} strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, title, sub }) {
  return (
    <div className="flex items-start gap-3">
      <Icon size={18} strokeWidth={1.6} className="text-brand-dark/55 mt-0.5" />
      <div>
        <div className="font-medium text-brand-dark text-sm">{title}</div>
        <div className="text-sm text-brand-dark/55">{sub}</div>
      </div>
    </div>
  );
}

function UpcomingItem({ u, t, lang }) {
  const a = iconBgByAccent[u.accent] || iconBgByAccent.green;
  const d = getLiveClassDisplay(u, lang);

  return (
    <div
      className="flex flex-row items-center justify-between p-4 rounded-xl border border-brand-gray-2 hover:bg-brand-surface-soft/60 transition-colors duration-500 gap-4"
      data-testid={`upcoming-${u.id}`}
    >
      <div className="flex items-center gap-4 w-1/3 min-w-0">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${a}`}>
          <BookOpen size={20} strokeWidth={1.6} />
        </div>
        <div className="min-w-0">
          <h4 className="font-medium text-brand-dark text-sm">{d.title}</h4>
          <p className="text-xs text-brand-dark/55">{d.teacher}</p>
          {d.category && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-dark/45">
              {d.category}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 text-sm">
          <Calendar size={14} strokeWidth={1.6} className="text-brand-dark/55" />
          <div>
            <div className="font-medium text-brand-dark">{d.date}</div>
            <div className="text-brand-dark/55 text-xs">{d.dateLong}</div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Clock size={14} strokeWidth={1.6} className="text-brand-dark/55" />
          <div>
            <div className="font-medium text-brand-dark">{u.time}</div>
            <div className="text-brand-dark/55 text-xs">{t("omanTime")}</div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2 shrink-0">
        <button
          type="button"
          disabled={!u.canJoin}
          className={`px-4 py-1.5 bg-[#DAECB8] text-brand-dark rounded-lg text-xs font-medium flex items-center justify-center gap-1 transition-all duration-500 ${
            u.canJoin ? "hover:bg-[#FAD8DF]" : "opacity-60 cursor-not-allowed"
          }`}
        >
          {t("joinClass")}
          <ArrowRight size={12} strokeWidth={1.8} />
        </button>
        <button
          type="button"
          className="px-4 py-1.5 bg-white border border-brand-gray-2 text-brand-dark/75 rounded-lg text-xs font-medium flex items-center justify-center gap-1 hover:bg-brand-surface-soft/60 transition-colors duration-500"
        >
          {t("viewDetails")}
          <ArrowRight size={12} strokeWidth={1.7} />
        </button>
      </div>
    </div>
  );
}
