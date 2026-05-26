import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  Heart,
  Globe,
  Calendar,
  ScreenShare,
  ChevronRight,
} from "lucide-react";
import DashboardHeader from "@/components/DashboardHeader";
import { useApp } from "@/context/AppContext";
import { liveClass, dashboardCommunities } from "@/data/mockData";

/* Live countdown — counts down from "Live in X minutes" to 0 */
function useCountdown(initialMinutes) {
  const [seconds, setSeconds] = useState(() => initialMinutes * 60 + 23 * 60 + 33);
  // hours = 01, minutes = 24, seconds = 33 initially (matches reference)

  useEffect(() => {
    const id = setInterval(
      () => setSeconds((s) => (s > 0 ? s - 1 : 0)),
      1000
    );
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

const iconMap = {
  "book-open": BookOpen,
  heart: Heart,
  globe: Globe,
  arabic: null, // rendered as Arabic text
};

export default function Dashboard() {
  const { t } = useApp();
  const navigate = useNavigate();
  const [hh, mm, ss] = useCountdown(0);

  return (
    <div className="page-surface min-h-screen flex flex-col bg-[#faf9fb]" data-testid="dashboard-screen">
      <DashboardHeader />

      <main className="flex-grow p-6 md:p-8 max-w-7xl mx-auto w-full space-y-8">
        {/* Live Class Hero Card */}
        <section
          className="bg-[#F1F8DE] rounded-[1.875em] p-6 md:p-8 border border-[#DAECB8]/60 relative overflow-hidden card-interactive"
          data-testid="live-class-hero"
        >
          {/* Decorative background SVG */}
          <div className="absolute bottom-0 right-0 opacity-25 pointer-events-none">
            <svg width="200" height="200" viewBox="0 0 200 200" fill="none" aria-hidden="true">
              <path
                d="M150 200C150 150 200 150 200 100C150 100 150 50 100 50C100 100 50 100 50 150C100 150 100 200 150 200Z"
                fill="#DAECB8"
              />
            </svg>
          </div>

          <div className="relative z-10 flex flex-col h-full justify-between">
            {/* Top: tags + title + teacher */}
            <div>
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="text-xs font-bold tracking-wider text-brand-dark/60 uppercase">
                  Today's Live Class
                </span>
                <span className="bg-[#FAD8DF] text-brand-dark text-xs font-bold px-3 py-1 rounded-full">
                  LIVE
                </span>
                <span className="bg-[#DAECB8] text-brand-dark text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  QUR'AN
                </span>
              </div>

              <h2 className="font-display text-3xl md:text-4xl text-brand-dark mb-6">
                Qur'an - Surah Al-Kahf
              </h2>

              <div className="flex items-center gap-4 mb-6">
                <img
                  alt="Teacher Avatar"
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                  src={liveClass.teacherAvatar}
                />
                <div>
                  <p className="font-semibold text-brand-dark">Ustadh Abdullah</p>
                  <p className="text-sm text-brand-dark/60">Qur'an Teacher</p>
                </div>
              </div>
            </div>

            {/* Middle: time + countdown timer */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 text-brand-dark shrink-0">
                  <Calendar size={22} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="font-bold text-brand-dark text-lg">07:30 PM</p>
                  <p className="text-sm text-brand-dark/55">Today</p>
                </div>
              </div>

              {/* Countdown timer */}
              <div className="flex items-center gap-3 bg-white/70 p-2 rounded-xl backdrop-blur-sm border border-white" data-testid="live-countdown">
                <TimerBox value={hh} label="Hours" />
                <span className="text-brand-dark/40 font-bold">:</span>
                <TimerBox value={mm} label="Minutes" />
                <span className="text-brand-dark/40 font-bold">:</span>
                <TimerBox value={ss} label="Seconds" />
              </div>
            </div>

            {/* Join class button */}
            <div className="mt-6">
              <button
                data-testid="join-class-btn"
                className="w-full bg-[#DAECB8] hover:bg-[#FAD8DF] text-brand-dark font-medium py-3.5 px-6 rounded-full shadow-sm transition-all duration-700 ease flex items-center justify-center gap-2 capitalize"
              >
                Join Class
                <ScreenShare size={18} strokeWidth={1.7} />
              </button>
            </div>
          </div>
        </section>

        {/* My Communities */}
        <section data-testid="my-communities">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 items-center">
            <h2 className="font-display text-2xl tracking-wide text-brand-dark/55 uppercase">
              My Communities
            </h2>
            <button
              data-testid="browse-more-communities-btn"
              onClick={() => navigate("/communities")}
              className="px-5 py-2 border border-[#DAECB8] text-brand-dark hover:bg-[#FAD8DF] hover:border-[#FAD8DF] rounded-full text-sm font-medium transition-all duration-700 ease capitalize"
            >
              Browse More Communities
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {dashboardCommunities.map((c) => {
              const a = accentMap[c.accent];
              const Icon = iconMap[c.icon];
              return (
                <div
                  key={c.id}
                  data-testid={`community-card-${c.id}`}
                  onClick={() => navigate("/my-courses")}
                  className="card-interactive bg-white rounded-[1.875em] p-6 border border-gray-100 shadow-sm cursor-pointer"
                >
                  <div className="flex items-center gap-5">
                    <div className={`w-16 h-16 rounded-[1.5em] ${a.iconBg} text-brand-dark flex items-center justify-center flex-shrink-0`}>
                      {c.icon === "arabic" ? (
                        <span className="font-arabic text-2xl">الله</span>
                      ) : Icon ? (
                        <Icon size={28} strokeWidth={1.5} />
                      ) : (
                        <BookOpen size={28} strokeWidth={1.5} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className={`inline-block px-3 py-1 ${a.chipBg} text-brand-dark text-[10px] font-bold uppercase tracking-wider rounded-full mb-2`}>
                        COMMUNITY
                      </span>
                      <h3 className="font-display text-2xl text-brand-dark leading-tight truncate">
                        {c.title}
                      </h3>
                    </div>
                    <ChevronRight
                      size={20}
                      strokeWidth={1.5}
                      className="text-brand-dark/30 group-hover:text-brand-dark transition-colors duration-500 shrink-0 hidden md:block"
                    />
                  </div>
                </div>
              );
            })}

            {/* Empty placeholder card */}
            <div
              className="rounded-[1.875em] border border-dashed border-[#DAECB8] bg-[#F1F8DE]/40 min-h-[140px] flex items-center justify-center"
              data-testid="community-placeholder"
            >
              <div className="text-sm text-brand-dark/40 font-medium tracking-wide">
                More communities coming soon
              </div>
            </div>
          </div>
        </section>

        {/* Quick link to live classes */}
        <div className="text-center pt-2">
          <a
            href="/live-classes"
            data-testid="dashboard-live-classes-link"
            onClick={(e) => {
              e.preventDefault();
              navigate("/live-classes");
            }}
            className="nav-link inline-block text-base font-medium text-brand-dark"
          >
            Live Classes
          </a>
        </div>
      </main>

      <footer className="border-t border-brand-form-border/20 mt-6">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-brand-dark/60">
          <span className="font-display uppercase tracking-wide text-brand-dark/80">
            Markaz Al Salam Academy
          </span>
          <div className="flex items-center gap-5">
            <a href="#" className="nav-link hover:text-brand-dark">Privacy Policy</a>
            <a href="#" className="nav-link hover:text-brand-dark">Terms of Service</a>
            <a href="#" className="nav-link hover:text-brand-dark">Support</a>
          </div>
          <span>© 2026 Markaz Al Salam Academy.</span>
        </div>
      </footer>
    </div>
  );
}

function TimerBox({ value, label }) {
  return (
    <div className="flex flex-col items-center bg-white px-3 py-1.5 rounded-lg shadow-sm min-w-[60px]">
      <span className="font-bold text-xl text-brand-dark tabular-nums">{value}</span>
      <span className="text-[10px] text-brand-dark/55 font-semibold uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}
