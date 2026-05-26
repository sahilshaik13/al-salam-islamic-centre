import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Heart, Globe, Calendar, ScreenShare, ChevronRight } from "lucide-react";
import DashboardHeader from "@/components/DashboardHeader";
import { useApp } from "@/context/AppContext";
import { liveClass, dashboardCommunities } from "@/data/mockData";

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

const accentMap = {
  green: { iconBg: "bg-[#DAECB8]", chipBg: "bg-[#DAECB8]" },
  pink: { iconBg: "bg-[#FAD8DF]", chipBg: "bg-[#FAD8DF]" },
  blue: { iconBg: "bg-[#AEDBE1]", chipBg: "bg-[#AEDBE1]" },
  peach: { iconBg: "bg-[#F6D6C8]", chipBg: "bg-[#F6D6C8]" },
  neutral: { iconBg: "bg-[#E9EBF2]", chipBg: "bg-[#E9EBF2]" },
};
const iconMap = { "book-open": BookOpen, heart: Heart, globe: Globe, arabic: null };

export default function DashboardMobile() {
  const navigate = useNavigate();
  const [hh, mm, ss] = useCountdown();

  return (
    <div className="page-surface bg-[#faf9fb]" data-testid="dashboard-screen">
      <DashboardHeader />
      <main className="m-page m-stack-lg w-full">
        <section className="m-card bg-[#F1F8DE] border border-[#DAECB8]/60 relative overflow-hidden" data-testid="live-class-hero">
          <div className="relative z-10 m-stack">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold tracking-wider text-brand-dark/60 uppercase">Today's Live Class</span>
              <span className="bg-[#FAD8DF] text-brand-dark text-[10px] font-bold px-2 py-0.5 rounded-full">LIVE</span>
              <span className="bg-[#DAECB8] text-brand-dark text-[9px] font-bold px-2 py-0.5 rounded-full uppercase">QUR'AN</span>
            </div>
            <h2 className="font-display m-title-page text-brand-dark">Qur'an - Surah Al-Kahf</h2>
            <div className="flex items-center gap-3">
              <img alt="Teacher" className="w-10 h-10 rounded-full object-cover border-2 border-white" src={liveClass.teacherAvatar} />
              <div>
                <p className="font-semibold text-sm text-brand-dark">Ustadh Abdullah</p>
                <p className="text-xs text-brand-dark/60">Qur'an Teacher</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-gray-100 shrink-0">
                <Calendar size={18} strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-bold text-brand-dark">07:30 PM</p>
                <p className="text-xs text-brand-dark/55">Today</p>
              </div>
            </div>
            <div className="timer-row-mobile flex items-center gap-2 bg-white/70 p-2 rounded-xl border border-white w-full justify-center" data-testid="live-countdown">
              <TimerBox value={hh} label="Hrs" />
              <span className="text-brand-dark/40 font-bold">:</span>
              <TimerBox value={mm} label="Min" />
              <span className="text-brand-dark/40 font-bold">:</span>
              <TimerBox value={ss} label="Sec" />
            </div>
            <button data-testid="join-class-btn" className="w-full bg-[#DAECB8] text-brand-dark font-medium py-3 px-4 rounded-full flex items-center justify-center gap-2 text-sm">
              Join Class <ScreenShare size={16} strokeWidth={1.7} />
            </button>
          </div>
        </section>

        <section data-testid="my-communities">
          <div className="flex flex-col gap-3 mb-4">
            <h2 className="font-display m-title-section text-brand-dark/55 uppercase">My Communities</h2>
            <button data-testid="browse-more-communities-btn" onClick={() => navigate("/communities")} className="w-full px-3 py-2 border border-[#DAECB8] text-brand-dark rounded-full m-text-caption font-medium">
              Browse More Communities
            </button>
          </div>
          <div className="m-stack">
            {dashboardCommunities.map((c) => {
              const a = accentMap[c.accent];
              const Icon = iconMap[c.icon];
              return (
                <div key={c.id} data-testid={`community-card-${c.id}`} onClick={() => navigate("/my-courses")} className="m-card bg-white border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2">
                    <div className={`w-9 h-9 rounded-lg ${a.iconBg} flex items-center justify-center shrink-0`}>
                      {c.icon === "arabic" ? <span className="font-arabic text-sm">الله</span> : Icon ? <Icon size={18} strokeWidth={1.5} /> : <BookOpen size={18} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className={`inline-block px-1.5 py-0.5 ${a.chipBg} text-[8px] font-bold uppercase rounded-full mb-0.5`}>COMMUNITY</span>
                      <h3 className="font-display m-title-card text-brand-dark truncate">{c.title}</h3>
                    </div>
                    <ChevronRight size={16} className="text-brand-dark/30 shrink-0" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="text-center pb-2">
          <a href="/live-classes" data-testid="dashboard-live-classes-link" onClick={(e) => { e.preventDefault(); navigate("/live-classes"); }} className="nav-link text-sm font-medium text-brand-dark">
            Live Classes
          </a>
        </div>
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
