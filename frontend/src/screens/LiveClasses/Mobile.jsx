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
import { liveClass, upcomingClasses } from "@/data/mockData";
import { useApp } from "@/context/AppContext";

const iconBgByAccent = {
  green: "bg-brand-green/40 text-brand-dark",
  blue: "bg-brand-blue/40 text-brand-dark",
  pink: "bg-brand-pink/50 text-brand-dark",
  peach: "bg-brand-peach/40 text-brand-dark",
};

export default function LiveClassesMobile() {
  const navigate = useNavigate();
  const { isRTL } = useApp();

  return (
    <div className="page-surface bg-[#faf9fb]" data-testid="live-classes-screen">
      <DashboardHeader />

      <main className="m-page w-full">
        <div className="flex flex-col gap-3 mb-6">
          <a
            href="/dashboard"
            data-testid="live-classes-home-link"
            onClick={(e) => {
              e.preventDefault();
              navigate("/dashboard");
            }}
            className="inline-flex items-center gap-1.5 text-xs text-brand-dark/60 font-medium nav-link"
          >
            Home
          </a>
          <h1 className="font-display m-title-page text-brand-dark uppercase tracking-tight">
            Live Classes
          </h1>
          <p className="text-brand-dark/55 text-sm">
            Join live lessons with our teachers and learn together.
          </p>
          <button
            data-testid="back-to-dashboard-btn"
            onClick={() => navigate("/dashboard")}
            className="btn-pill ghost py-2 px-4 text-xs w-full"
          >
            {isRTL ? <ArrowRight size={13} /> : <ArrowLeft size={13} />}
            Back to dashboard
          </button>
        </div>

        <div className="flex gap-2 mb-5 overflow-x-auto pb-1 w-full">
          <button className="btn-pill green py-1.5 px-4 text-xs font-medium whitespace-nowrap shrink-0">
            All Classes
          </button>
          <button className="btn-pill ghost py-1.5 px-4 text-xs font-medium whitespace-nowrap shrink-0">
            Today
          </button>
          <button className="btn-pill ghost py-1.5 px-4 text-xs font-medium whitespace-nowrap shrink-0">
            This Week
          </button>
          <button className="btn-pill ghost py-1.5 px-4 text-xs font-medium whitespace-nowrap shrink-0">
            Next 7 Days
          </button>
        </div>

        <div className="space-y-5">
          <div className="bg-white rounded-xl p-4 shadow-sm relative overflow-hidden border border-brand-gray-2/60" data-testid="today-live-card">
            <div className="absolute bottom-0 end-0 w-24 h-24 bg-brand-green/30 rounded-tl-full opacity-50 z-0" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[10px] font-bold tracking-wider text-brand-dark/55 uppercase">
                  Today's Live Class
                </span>
                <span className="chip pink text-[9px] font-bold">LIVE</span>
              </div>
              <h2 className="text-xl text-brand-dark mb-4 font-display">Qur'an - Surah Al-Kahf</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <img src={liveClass.teacherAvatar} alt="Teacher" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="font-medium text-brand-dark text-sm">Ustadh Abdullah</div>
                    <div className="text-xs text-brand-dark/55">Qur'an Teacher</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <InfoRow icon={Calendar} title="Today" sub="May 25, 2026" />
                  <InfoRow icon={Clock} title="07:30 PM" sub="(Oman Time)" />
                  <InfoRow icon={Users} title="128" sub="Students joining" />
                </div>
                <div className="flex flex-col gap-2 pt-1">
                  <button data-testid="hero-join-class-btn" className="w-full py-2.5 px-3 bg-[#DAECB8] text-brand-dark rounded-xl font-medium flex items-center justify-center gap-2 text-sm">
                    Join class
                    <ArrowRight size={14} strokeWidth={1.8} />
                  </button>
                  <button className="w-full py-2.5 px-3 bg-white border border-brand-gray-2 text-brand-dark rounded-xl font-medium flex items-center justify-center gap-2 text-sm">
                    <Calendar size={14} strokeWidth={1.6} />
                    Add to calendar
                  </button>
                  <button className="w-full py-2.5 px-3 bg-white border border-brand-gray-2 text-brand-dark rounded-xl font-medium flex items-center justify-center gap-2 text-sm">
                    View class details
                    <ArrowRight size={14} strokeWidth={1.7} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg text-brand-dark mb-3 font-display">Upcoming</h3>
            <div className="bg-white rounded-xl shadow-sm p-2 border border-brand-gray-2/60">
              <div className="space-y-2">
                {upcomingClasses.map((u) => (
                  <UpcomingItem key={u.id} u={u} />
                ))}
              </div>
              <div className="mt-3 text-center pb-1">
                <button className="btn-pill ghost py-1.5 px-4 text-xs w-full">
                  View all scheduled classes
                  <ChevronDown size={12} strokeWidth={1.7} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function InfoRow({ icon: Icon, title, sub }) {
  return (
    <div className="flex items-start gap-2">
      <Icon size={16} strokeWidth={1.6} className="text-brand-dark/55 mt-0.5 shrink-0" />
      <div>
        <div className="font-medium text-brand-dark text-xs">{title}</div>
        <div className="text-xs text-brand-dark/55">{sub}</div>
      </div>
    </div>
  );
}

function UpcomingItem({ u }) {
  const a = iconBgByAccent[u.accent] || iconBgByAccent.green;
  return (
    <div
      className="flex flex-col gap-3 p-3 rounded-xl border border-brand-gray-2"
      data-testid={`upcoming-${u.id}`}
    >
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${a}`}>
          <BookOpen size={18} strokeWidth={1.6} />
        </div>
        <div>
          <h4 className="font-medium text-brand-dark text-sm">{u.title}</h4>
          <p className="text-xs text-brand-dark/55">{u.teacher}</p>
        </div>
      </div>
      <div className="flex gap-4">
        <div className="flex items-center gap-1.5 text-xs">
          <Calendar size={12} strokeWidth={1.6} className="text-brand-dark/55" />
          <div>
            <div className="font-medium text-brand-dark">{u.date}</div>
            <div className="text-brand-dark/55 text-[10px]">{u.dateLong}</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs">
          <Clock size={12} strokeWidth={1.6} className="text-brand-dark/55" />
          <div>
            <div className="font-medium text-brand-dark">{u.time}</div>
            <div className="text-brand-dark/55 text-[10px]">(Oman Time)</div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <button
          className={`px-3 py-1.5 bg-[#DAECB8] text-brand-dark rounded-lg text-xs font-medium flex items-center justify-center gap-1 ${
            u.canJoin ? "" : "opacity-60 cursor-not-allowed"
          }`}
        >
          Join class
          <ArrowRight size={11} strokeWidth={1.8} />
        </button>
        <button className="px-3 py-1.5 bg-white border border-brand-gray-2 text-brand-dark/75 rounded-lg text-xs font-medium flex items-center justify-center gap-1">
          View details
          <ArrowRight size={11} strokeWidth={1.7} />
        </button>
      </div>
    </div>
  );
}
