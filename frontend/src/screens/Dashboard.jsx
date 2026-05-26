import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Play,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  BookOpen,
  Heart,
} from "lucide-react";
import DashboardHeader from "@/components/DashboardHeader";
import { useApp } from "@/context/AppContext";
import { liveClass, dashboardCommunities } from "@/data/mockData";

export default function Dashboard() {
  const { t } = useApp();
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState({ "foundations-fiqh": true });

  return (
    <div className="page-surface min-h-screen flex flex-col bg-[#faf9fb]" data-testid="dashboard-screen">
      <DashboardHeader />

      <main className="flex-grow max-w-[1200px] mx-auto w-full px-4 md:px-10 py-10 md:py-14">
        {/* Live class hero */}
        <section
          className="rounded-[1.875em] border border-brand-green/40 bg-gradient-to-br from-[#F1F8DE] via-[#F7FBFC] to-[#E9F4F6] p-6 md:p-10 mb-12 relative overflow-hidden"
          data-testid="live-class-hero"
        >
          <div className="absolute -top-10 -right-10 w-80 h-80 rounded-full bg-[#DAECB8]/35 blur-3xl pointer-events-none" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 relative">
            <div className="md:col-span-7 flex flex-col">
              <div className="inline-flex items-center gap-2 self-start mb-4">
                <span className="inline-flex items-center gap-2 chip green">
                  <span className="chip-dot" />
                  Live in {liveClass.liveInMinutes} Mins
                </span>
              </div>
              <h2 className="font-display text-[2.25rem] md:text-[3.4rem] leading-[1.02] tracking-tight text-[#54643b] uppercase mb-4">
                Tafsir Surah Al-Kahf
              </h2>
              <p className="text-[15px] text-brand-dark/75 max-w-lg mb-7 leading-relaxed">
                Join Shaykh Abdullah for the weekly deep dive into the lessons and protections offered in Surah Al-Kahf. Prepare your notes.
              </p>
              <button
                data-testid="join-broadcast-btn"
                className="btn-pill dark self-start px-6 py-3"
              >
                Join Broadcast
                <span className="pill-icon">
                  <Play size={14} strokeWidth={2.2} className="ml-0.5" />
                </span>
              </button>
            </div>

            <div className="md:col-span-5">
              <div className="rounded-[1.4em] overflow-hidden aspect-[5/3] shadow-[0_30px_60px_-30px_rgba(20,30,10,0.35)] border border-white/60">
                <img
                  src={liveClass.cover}
                  alt="Live class"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* My communities */}
        <section className="mb-10" data-testid="my-communities">
          <div className="flex items-end justify-between mb-7 flex-wrap gap-4">
            <h2 className="font-display text-[1.5rem] md:text-[2.5rem] tracking-wide text-brand-dark/85 uppercase leading-none">
              My Communities
            </h2>
            <button
              data-testid="browse-more-communities-btn"
              onClick={() => navigate("/communities")}
              className="btn-pill ghost py-2 px-5 text-sm border-brand-green hover:bg-brand-pink/40"
            >
              Browse More Communities
            </button>
          </div>

          <div className="space-y-4">
            {dashboardCommunities.map((c) => {
              const isOpen = expanded[c.id];
              return (
                <article
                  key={c.id}
                  className="rounded-[1.5em] bg-white border border-brand-form-border/20 overflow-hidden transition-all duration-500"
                  data-testid={`community-row-${c.id}`}
                >
                  <button
                    onClick={() =>
                      setExpanded((e) => ({ ...e, [c.id]: !e[c.id] }))
                    }
                    className={`w-full flex items-center justify-between p-5 hover:bg-brand-surface-soft/60 transition-all duration-500 ${isOpen ? "bg-brand-surface-soft/70" : ""}`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          c.accent === "green" ? "bg-brand-green/40" : "bg-brand-blue/40"
                        }`}
                      >
                        {c.icon === "heart" ? (
                          <Heart size={20} strokeWidth={1.6} className="text-brand-dark" />
                        ) : (
                          <BookOpen size={20} strokeWidth={1.6} className="text-brand-dark" />
                        )}
                      </span>
                      <div className="text-start">
                        <h3 className="font-display text-xl text-brand-dark leading-tight">{c.title}</h3>
                        <p className="text-sm text-brand-dark/60">
                          {c.members} Members • Last active {c.lastActive}
                        </p>
                      </div>
                    </div>
                    {isOpen ? (
                      <ChevronUp size={18} strokeWidth={1.8} className="text-brand-dark/60" />
                    ) : (
                      <ChevronDown size={18} strokeWidth={1.8} className="text-brand-dark/60" />
                    )}
                  </button>

                  {isOpen && c.courses.length > 0 && (
                    <div className="p-6 md:p-7 border-t border-brand-form-border/15">
                      <h4 className="text-sm font-medium text-brand-dark/70 mb-4">
                        Active Courses in this Track
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {c.courses.map((course) => (
                          <div
                            key={course.id}
                            data-testid={`course-card-${course.id}`}
                            onClick={() => navigate("/my-courses")}
                            className="card-interactive course-img-wrap relative aspect-[5/3] cursor-pointer"
                          >
                            <img src={course.cover} alt={course.title} className="w-full h-full object-cover" />
                            <div className="absolute top-4 left-4 z-10">
                              <span
                                className={`chip ${
                                  course.statusKey === "inProgress" ? "green" : ""
                                } text-xs`}
                              >
                                <span className="chip-dot" /> {course.status}
                              </span>
                            </div>
                            <div className="absolute bottom-4 left-4 right-4 z-10">
                              <h3 className="text-white font-semibold text-lg mb-2">{course.title}</h3>
                              <div className="h-1.5 w-full rounded-full bg-white/30">
                                <div
                                  className="h-full rounded-full bg-brand-green"
                                  style={{ width: `${course.progress}%` }}
                                />
                              </div>
                              <p className="text-white/85 text-xs mt-1">{course.progress}% Completed</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-center mt-6">
                        <button className="btn-pill ghost text-sm py-2 px-5">
                          Go to Community Discussion
                          <MessageSquare size={15} strokeWidth={1.6} />
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* Quick link to live classes */}
        <div className="text-center mt-12">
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
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-brand-dark/60">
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
