import React from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Heart, User, ChartBar, Users, ArrowRight } from "lucide-react";
import AuthHeader from "@/components/AuthHeader";
import { AmbientGlows } from "@/components/Decor";
import { communities } from "@/data/mockData";
import { useApp } from "@/context/AppContext";
import { useProgress } from "@/context/ProgressContext";

const accentStyles = {
  green: {
    iconBg: "bg-brand-green/30",
    iconColor: "text-[#7CAF1A]",
    chipBg: "bg-brand-green/30",
    chipColor: "text-[#7CAF1A]",
    barBg: "bg-brand-green/30",
    barFill: "bg-[#9FC55C]",
    joinBg: "bg-brand-green hover:bg-brand-pink",
    border: "border-brand-green/30",
    glow: "from-brand-green/20 to-transparent",
  },
  pink: {
    iconBg: "bg-brand-pink/50",
    iconColor: "text-[#D65B75]",
    chipBg: "bg-brand-pink/50",
    chipColor: "text-[#D65B75]",
    barBg: "bg-brand-pink/40",
    barFill: "bg-[#E396A6]",
    joinBg: "bg-brand-pink hover:bg-brand-green",
    border: "border-brand-pink/50",
    glow: "from-brand-pink/30 to-transparent",
  },
  blue: {
    iconBg: "bg-brand-blue/40",
    iconColor: "text-[#4A8E99]",
    chipBg: "bg-brand-blue/40",
    chipColor: "text-[#4A8E99]",
    barBg: "bg-brand-blue/30",
    barFill: "bg-[#6EBAC4]",
    joinBg: "bg-brand-blue hover:bg-brand-green",
    border: "border-brand-blue/50",
    glow: "from-brand-blue/20 to-transparent",
  },
  peach: {
    iconBg: "bg-brand-peach/40",
    iconColor: "text-[#D68B6B]",
    chipBg: "bg-brand-peach/40",
    chipColor: "text-[#D68B6B]",
    barBg: "bg-brand-peach/40",
    barFill: "bg-[#EAA585]",
    joinBg: "bg-brand-peach hover:bg-brand-green",
    border: "border-brand-peach/50",
    glow: "from-brand-peach/30 to-transparent",
  },
};

export default function CommunitiesMobile() {
  const { user, t, l } = useApp();
  const { getCourseProgress, getContinueTarget } = useProgress();
  const navigate = useNavigate();

  return (
    <div className="page-surface bg-[#F7FBFC]" data-testid="communities-screen">
      <AmbientGlows />
      <AuthHeader
        rightSlot={
          <img
            alt="User Avatar"
            src={user.avatar}
            className="w-9 h-9 rounded-full object-cover border-2 border-brand-pink ms-2"
            data-testid="communities-avatar"
          />
        }
      />

      <main className="m-page relative z-10 w-full">
        <h1 className="font-display m-title-page tracking-tight uppercase text-brand-dark text-center mb-4">
          {t("recommendedCommunities")}
        </h1>

        <div className="m-stack-lg stagger" data-testid="community-grid">
          {communities.map((c) => {
            const a = accentStyles[c.accent];
            const courseProgress = getCourseProgress(c.id);
            const next = getContinueTarget(c.id);
            return (
              <article
                key={c.id}
                className={`m-card bg-white border ${a.border} shadow-sm relative overflow-hidden`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${a.glow} pointer-events-none`} />
                <div className="relative">
                  <div className="flex items-start gap-2 mb-2">
                    <div className={`w-9 h-9 ${a.iconBg} rounded-lg flex items-center justify-center shrink-0`}>
                      {c.icon === "arabic" ? (
                        <span className={`text-base font-arabic ${a.iconColor}`}>الله</span>
                      ) : c.icon === "heart" ? (
                        <Heart size={18} strokeWidth={1.6} className={a.iconColor} />
                      ) : (
                        <BookOpen size={18} strokeWidth={1.6} className={a.iconColor} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className={`inline-block ${a.chipBg} ${a.chipColor} text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider mb-0.5`}>
                        {c.category}
                      </span>
                      <h3 className="m-title-card font-bold text-brand-dark">{l(c, "title")}</h3>
                      <p className="m-text-caption text-brand-dark/60">{c.subtitle}</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        <Chip>
                          <User size={10} strokeWidth={1.8} /> Age {c.age}
                        </Chip>
                        <Chip>
                          <ChartBar size={10} strokeWidth={1.8} /> Level {c.level}
                        </Chip>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 text-[10px] font-bold text-brand-dark/65 uppercase tracking-wider mb-2">
                    <span>
                      {courseProgress.completed} / {courseProgress.total}{" "}
                      <span className="font-normal text-brand-dark/45">STEPS</span>
                    </span>
                    <span className="truncate">NEXT: {next.title.toUpperCase()}</span>
                  </div>
                  <div className={`w-full ${a.barBg} rounded-full h-1.5 mb-5 overflow-hidden`}>
                    <div
                      className={`${a.barFill} h-1.5 rounded-full transition-all duration-700`}
                      style={{ width: `${courseProgress.percent}%` }}
                    />
                  </div>

                  <div className="community-card-actions flex gap-2">
                    <button
                      data-testid={`join-${c.id}-btn`}
                      onClick={() => navigate("/dashboard")}
                      className={`flex-1 ${a.joinBg} text-brand-dark font-medium py-2.5 px-3 rounded-full flex items-center justify-center gap-2 text-sm transition-all duration-700 ease`}
                    >
                      <Users size={14} strokeWidth={1.7} /> {t("joinCommunity")}
                    </button>
                    <button
                      data-testid={`view-${c.id}-btn`}
                      onClick={() => navigate("/invite-result", { state: { communityId: c.id } })}
                      className={`flex-1 bg-white border-2 ${a.border} text-brand-dark font-medium py-2.5 px-3 rounded-full text-sm transition-all duration-700`}
                    >
                      {t("viewDetails")}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-5 flex justify-center pb-1">
          <button
            data-testid="continue-to-dashboard-btn"
            onClick={() => navigate("/dashboard")}
            className="btn-pill green px-8 py-3 text-sm w-full"
          >
            <ArrowRight size={16} strokeWidth={1.7} /> {t("continueDashboard")}
          </button>
        </div>
      </main>
    </div>
  );
}

function Chip({ children }) {
  return (
    <span className="inline-flex items-center gap-1 bg-gray-50 text-brand-dark/65 text-[10px] px-2 py-1 rounded-full border border-gray-100">
      {children}
    </span>
  );
}
