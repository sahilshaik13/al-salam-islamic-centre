import React from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Heart, User, ChartBar, Users, ArrowRight } from "lucide-react";
import AuthHeader from "@/components/AuthHeader";
import { AmbientGlows, CornerLeaf } from "@/components/Decor";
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

export default function CommunitiesDesktop() {
  const { user, t, l } = useApp();
  const { getCourseProgress, getContinueTarget } = useProgress();
  const navigate = useNavigate();

  return (
    <div className="page-surface min-h-screen flex flex-col bg-[#F7FBFC]" data-testid="communities-screen">
      <AmbientGlows />
      <CornerLeaf position="top-right" />
      <AuthHeader
        rightSlot={
          <img
            alt="User Avatar"
            src={user.avatar}
            className="w-10 h-10 rounded-full object-cover border-2 border-brand-pink ms-2"
            data-testid="communities-avatar"
          />
        }
      />

      <main className="flex-grow max-w-[1200px] mx-auto w-full px-10 py-16 relative z-10">
        <h1 className="font-display text-[4rem] leading-[1.05] tracking-tight uppercase text-brand-dark text-center mb-16">
          Recommended Communities
        </h1>

        <div className="grid grid-cols-2 gap-6 stagger" data-testid="community-grid">
          {communities.map((c) => {
            const a = accentStyles[c.accent];
            const courseProgress = getCourseProgress(c.id);
            const next = getContinueTarget(c.id);
            return (
              <article
                key={c.id}
                className={`bg-white rounded-[1.875em] p-8 border ${a.border} shadow-sm relative overflow-hidden card-interactive`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${a.glow} pointer-events-none`} />
                <div className="relative">
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`w-16 h-16 ${a.iconBg} rounded-2xl flex items-center justify-center shrink-0`}>
                      {c.icon === "arabic" ? (
                        <span className={`text-3xl font-arabic ${a.iconColor}`}>الله</span>
                      ) : c.icon === "heart" ? (
                        <Heart size={28} strokeWidth={1.6} className={a.iconColor} />
                      ) : (
                        <BookOpen size={28} strokeWidth={1.6} className={a.iconColor} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className={`inline-block ${a.chipBg} ${a.chipColor} text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider mb-2`}>
                        {c.category}
                      </span>
                      <h3 className="text-2xl font-bold text-brand-dark leading-tight">{c.title}</h3>
                      <p className="text-base text-brand-dark/60 mt-1">{c.subtitle}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <Chip>
                          <User size={11} strokeWidth={1.8} /> Age {c.age}
                        </Chip>
                        <Chip>
                          <ChartBar size={11} strokeWidth={1.8} /> Level {c.level}
                        </Chip>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between text-[11px] font-bold text-brand-dark/65 uppercase tracking-wider mb-3">
                    <span>
                      {courseProgress.completed} / {courseProgress.total}{" "}
                      <span className="font-normal text-brand-dark/45">STEPS</span>
                    </span>
                    <span className="truncate ml-2">NEXT: {next.title.toUpperCase()}</span>
                  </div>
                  <div className={`w-full ${a.barBg} rounded-full h-2 mb-8 overflow-hidden`}>
                    <div
                      className={`${a.barFill} h-2 rounded-full transition-all duration-700`}
                      style={{ width: `${courseProgress.percent}%` }}
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      data-testid={`join-${c.id}-btn`}
                      onClick={() => navigate("/dashboard")}
                      className={`flex-1 ${a.joinBg} text-brand-dark font-medium py-3 px-4 rounded-full flex items-center justify-center gap-2 transition-all duration-700 ease`}
                    >
                      <Users size={15} strokeWidth={1.7} /> {t("joinCommunity")}
                    </button>
                    <button
                      data-testid={`view-${c.id}-btn`}
                      onClick={() => navigate("/invite-result", { state: { communityId: c.id } })}
                      className={`flex-1 bg-white border-2 ${a.border} text-brand-dark font-medium py-3 px-4 rounded-full hover:bg-gray-50 transition-all duration-700`}
                    >
                      {t("viewDetails")}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex justify-center">
          <button
            data-testid="continue-to-dashboard-btn"
            onClick={() => navigate("/dashboard")}
            className="btn-pill green px-10 py-4 text-[15px]"
          >
            <ArrowRight size={18} strokeWidth={1.7} /> Continue to dashboard
          </button>
        </div>
      </main>
    </div>
  );
}

function Chip({ children }) {
  return (
    <span className="inline-flex items-center gap-1 bg-gray-50 text-brand-dark/65 text-xs px-3 py-1.5 rounded-full border border-gray-100">
      {children}
    </span>
  );
}
