import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Users,
  BookOpen,
  Building,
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

export default function LiveClasses() {
  const navigate = useNavigate();
  const { isRTL } = useApp();

  return (
    <div className="page-surface min-h-screen flex flex-col bg-[#faf9fb]" data-testid="live-classes-screen">
      <DashboardHeader />

      <main className="max-w-[1200px] mx-auto w-full px-4 md:px-10 py-10 flex flex-col items-center">
        {/* Page header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 w-full">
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
              Home
            </a>
            <h1 className="font-display text-3xl md:text-5xl text-brand-dark uppercase tracking-tight mb-2">
              Live Classes
            </h1>
            <p className="text-brand-dark/55 max-w-md">
              Join live lessons with our teachers and learn together.
            </p>
          </div>
          <button
            data-testid="back-to-dashboard-btn"
            onClick={() => navigate("/dashboard")}
            className="btn-pill ghost py-2.5 px-5 text-sm self-start md:self-auto"
          >
            {isRTL ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
            Back to dashboard
          </button>
        </div>

        {/* Filters */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2 justify-start md:justify-center w-full">
          <button className="btn-pill green py-2 px-5 text-sm font-medium whitespace-nowrap">
            All Classes
          </button>
          <button className="btn-pill ghost py-2 px-5 text-sm font-medium whitespace-nowrap">
            Today
          </button>
          <button className="btn-pill ghost py-2 px-5 text-sm font-medium whitespace-nowrap">
            This Week
          </button>
          <button className="btn-pill ghost py-2 px-5 text-sm font-medium whitespace-nowrap">
            Next 7 Days
          </button>
        </div>

        <div className="w-full space-y-8">
          {/* Today's live class */}
          <div className="bg-white rounded-2xl p-6 md:p-7 shadow-sm relative overflow-hidden border border-brand-gray-2/60 card-interactive" data-testid="today-live-card">
            <div className="absolute bottom-0 end-0 w-32 h-32 bg-brand-green/30 rounded-tl-full opacity-50 z-0" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-bold tracking-wider text-brand-dark/55 uppercase">
                  Today's Live Class
                </span>
                <span className="chip pink text-[10px] font-bold">LIVE</span>
              </div>
              <h2 className="text-2xl text-brand-dark mb-6 font-display">Qur'an - Surah Al-Kahf</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <img
                      src={liveClass.teacherAvatar}
                      alt="Teacher"
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-medium text-brand-dark">Ustadh Abdullah</div>
                      <div className="text-sm text-brand-dark/55">Qur'an Teacher</div>
                    </div>
                  </div>
                  <div className="space-y-3 pt-2">
                    <InfoRow icon={Calendar} title="Today" sub="May 25, 2026" />
                    <InfoRow icon={Clock} title="07:30 PM" sub="(Oman Time)" />
                    <InfoRow icon={Users} title="128" sub="Students joining" />
                  </div>
                </div>

                <div className="flex flex-col gap-3 justify-start md:justify-center">
                  <button data-testid="hero-join-class-btn" className="w-full py-3 px-4 bg-[#DAECB8] hover:bg-[#FAD8DF] text-brand-dark rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-700 ease">
                    Join class
                    <ArrowRight size={15} strokeWidth={1.8} />
                  </button>
                  <button className="w-full py-3 px-4 bg-white border border-brand-gray-2 hover:bg-brand-surface-soft/60 text-brand-dark rounded-xl font-medium flex items-center justify-center gap-2 transition-colors duration-500">
                    <Calendar size={15} strokeWidth={1.6} />
                    Add to calendar
                  </button>
                  <button className="w-full py-3 px-4 bg-white border border-brand-gray-2 hover:bg-brand-surface-soft/60 text-brand-dark rounded-xl font-medium flex items-center justify-center gap-2 transition-colors duration-500">
                    View class details
                    <ArrowRight size={15} strokeWidth={1.7} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming */}
          <div>
            <h3 className="text-xl text-brand-dark mb-4 font-display">Upcoming</h3>
            <div className="bg-white rounded-2xl shadow-sm p-2 border border-brand-gray-2/60">
              <div className="space-y-2">
                {upcomingClasses.map((u) => (
                  <UpcomingItem key={u.id} u={u} />
                ))}
              </div>
              <div className="mt-4 text-center pb-2">
                <button className="btn-pill ghost py-2 px-5 text-sm">
                  View all scheduled classes
                  <ChevronDown size={14} strokeWidth={1.7} />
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
    <div className="flex items-start gap-3">
      <Icon size={18} strokeWidth={1.6} className="text-brand-dark/55 mt-0.5" />
      <div>
        <div className="font-medium text-brand-dark text-sm">{title}</div>
        <div className="text-sm text-brand-dark/55">{sub}</div>
      </div>
    </div>
  );
}

function UpcomingItem({ u }) {
  const a = iconBgByAccent[u.accent] || iconBgByAccent.green;
  return (
    <div
      className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-xl border border-brand-gray-2 hover:bg-brand-surface-soft/60 transition-colors duration-500 gap-4"
      data-testid={`upcoming-${u.id}`}
    >
      <div className="flex items-center gap-4 w-full md:w-1/3">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${a}`}>
          <BookOpen size={20} strokeWidth={1.6} />
        </div>
        <div>
          <h4 className="font-medium text-brand-dark text-sm">{u.title}</h4>
          <p className="text-xs text-brand-dark/55">{u.teacher}</p>
        </div>
      </div>
      <div className="flex items-center gap-8 w-full md:w-auto">
        <div className="flex items-center gap-2 text-sm">
          <Calendar size={14} strokeWidth={1.6} className="text-brand-dark/55" />
          <div>
            <div className="font-medium text-brand-dark">{u.date}</div>
            <div className="text-brand-dark/55 text-xs">{u.dateLong}</div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Clock size={14} strokeWidth={1.6} className="text-brand-dark/55" />
          <div>
            <div className="font-medium text-brand-dark">{u.time}</div>
            <div className="text-brand-dark/55 text-xs">(Oman Time)</div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2 w-full md:w-auto">
        <button
          className={`px-4 py-1.5 bg-[#DAECB8] text-brand-dark rounded-lg text-xs font-medium flex items-center justify-center gap-1 transition-all duration-500 ${
            u.canJoin ? "hover:bg-[#FAD8DF]" : "opacity-60 cursor-not-allowed"
          }`}
        >
          Join class
          <ArrowRight size={12} strokeWidth={1.8} />
        </button>
        <button className="px-4 py-1.5 bg-white border border-brand-gray-2 text-brand-dark/75 rounded-lg text-xs font-medium flex items-center justify-center gap-1 hover:bg-brand-surface-soft/60 transition-colors duration-500">
          View details
          <ArrowRight size={12} strokeWidth={1.7} />
        </button>
      </div>
    </div>
  );
}
