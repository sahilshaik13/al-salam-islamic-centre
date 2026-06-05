import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, ScreenShare } from "lucide-react";
import DashboardHeader from "@/components/DashboardHeader";
import DashboardCommunityCard from "@/components/DashboardCommunityCard";
import { useApp } from "@/context/AppContext";
import { liveClass, dashboardCommunities } from "@/data/mockData";
import { pickLocalized } from "@/lib/i18n";
import { useDashboardCommunityExpand } from "@/hooks/useDashboardCommunityExpand";

function useCountdown() {
  const [seconds, setSeconds] = useState(() => 24 * 60 + 33);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return [h, m, s].map((n) => n.toString().padStart(2, "0"));
}

export default function DashboardMobile() {
  const navigate = useNavigate();
  const { t, lang } = useApp();
  const [hh, mm, ss] = useCountdown();
  const { expandedCommunityId, toggleCommunity } = useDashboardCommunityExpand();

  return (
    <div className="page-surface bg-[#faf9fb]" data-testid="dashboard-screen">
      <DashboardHeader />
      <main className="m-page m-stack-lg w-full">
        <section className="m-card bg-[#F1F8DE] border border-[#DAECB8]/60 relative overflow-hidden" data-testid="live-class-hero">
          <div className="relative z-10 m-stack">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold tracking-wider text-brand-dark/60 uppercase">{t("todayLive")}</span>
              <span className="bg-[#FAD8DF] text-brand-dark text-[10px] font-bold px-2 py-0.5 rounded-full">{t("live")}</span>
              <span className="bg-[#DAECB8] text-brand-dark text-[9px] font-bold px-2 py-0.5 rounded-full uppercase">{t("categoryQuran")}</span>
            </div>
            <h2 className="font-display m-title-page text-brand-dark">{pickLocalized(liveClass, "title", lang) || liveClass.title}</h2>
            <div className="flex items-center gap-3">
              <img alt="Teacher" className="w-10 h-10 rounded-full object-cover border-2 border-white" src={liveClass.teacherAvatar} />
              <div>
                <p className="font-semibold text-sm text-brand-dark">Ustadh Abdullah</p>
                <p className="text-xs text-brand-dark/60">{t("quranTeacher")}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-gray-100 shrink-0">
                <Calendar size={18} strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-bold text-brand-dark">07:30 PM</p>
                <p className="text-xs text-brand-dark/55">{t("today")}</p>
              </div>
            </div>
            <div className="timer-row-mobile flex items-center gap-2 bg-white/70 p-2 rounded-xl border border-white w-full justify-center" data-testid="live-countdown">
              <TimerBox value={hh} label={t("hrs")} />
              <span className="text-brand-dark/40 font-bold">:</span>
              <TimerBox value={mm} label={t("min")} />
              <span className="text-brand-dark/40 font-bold">:</span>
              <TimerBox value={ss} label={t("sec")} />
            </div>
            <button data-testid="join-class-btn" className="w-full bg-[#DAECB8] text-brand-dark font-medium py-3 px-4 rounded-full flex items-center justify-center gap-2 text-sm">
              {t("joinClass")} <ScreenShare size={16} strokeWidth={1.7} />
            </button>
          </div>
        </section>

        <section data-testid="my-communities">
          <div className="flex flex-col gap-3 mb-4">
            <h2 className="font-display m-title-section text-brand-dark/55 uppercase">{t("myCommunities")}</h2>
            <button data-testid="browse-more-communities-btn" onClick={() => navigate("/communities")} className="w-full px-3 py-2 border border-[#DAECB8] text-brand-dark rounded-full m-text-caption font-medium">
              {t("browseMore")}
            </button>
          </div>
          <div className="m-stack">
            {dashboardCommunities.map((c) => (
              <DashboardCommunityCard
                key={c.id}
                community={c}
                expanded={expandedCommunityId === c.id}
                onToggle={() => toggleCommunity(c.id)}
                variant="mobile"
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function TimerBox({ value, label }) {
  return (
    <div className="timer-box-mobile flex flex-col items-center bg-white px-2 py-1 rounded-lg shadow-sm">
      <span className="timer-value font-bold text-brand-dark tabular-nums">{value}</span>
      <span className="text-[9px] text-brand-dark/55 font-semibold uppercase">{label}</span>
    </div>
  );
}
