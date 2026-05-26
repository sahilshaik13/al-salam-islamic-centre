import React from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  Calendar,
  CheckSquare,
  Award,
  UserPlus,
  Home,
  Info,
  Headphones,
  Phone,
  MessageCircle,
  Clock,
} from "lucide-react";
import AuthHeader from "@/components/AuthHeader";
import { AmbientGlows, CornerLeaf } from "@/components/Decor";
import { useApp } from "@/context/AppContext";

export default function InviteResult() {
  const { user } = useApp();
  const navigate = useNavigate();

  return (
    <div className="page-surface min-h-screen flex flex-col bg-[#F7FBFC]" data-testid="invite-screen">
      <AmbientGlows />
      <CornerLeaf position="top-left" />
      <CornerLeaf position="top-right" />
      <AuthHeader
        rightSlot={
          <img
            alt="User Avatar"
            src={user.avatar}
            className="w-10 h-10 rounded-full object-cover border-2 border-brand-pink ms-2"
            data-testid="invite-avatar"
          />
        }
      />

      <main className="flex-grow max-w-[1200px] mx-auto w-full px-4 md:px-10 py-10 md:py-14 relative z-10">
        <h1 className="font-display text-[2rem] md:text-[4.2rem] leading-[1.05] tracking-tight uppercase text-brand-dark text-center mb-10 md:mb-14">
          Community Invitation
        </h1>

        <div className="bg-white rounded-[1.875em] border border-brand-green/30 shadow-sm p-6 md:p-8 max-w-4xl mx-auto" data-testid="invite-card">
          {/* Course detail card */}
          <div className="bg-[#F7FBFC] rounded-[1.875em] border border-brand-blue/30 p-6 md:p-7 mb-6">
            <div className="flex flex-col md:flex-row gap-6 mb-6">
              <div className="w-24 h-24 bg-brand-green/30 rounded-[1.875em] flex items-center justify-center shrink-0">
                <BookOpen size={36} strokeWidth={1.5} className="text-brand-dark/75" />
              </div>
              <div className="flex-1">
                <span className="inline-block bg-brand-pink/60 text-brand-dark text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full mb-2">
                  INVITED COMMUNITY
                </span>
                <h3 className="font-display text-2xl md:text-3xl text-brand-dark mb-2">Qur'an Foundations</h3>
                <div className="flex flex-wrap items-center gap-2 text-sm text-brand-dark/70 mb-3">
                  <span>Beginner</span>
                  <span className="w-1 h-1 bg-brand-gray rounded-full" />
                  <span>Ages 10+</span>
                </div>
                <p className="text-brand-dark/80 text-sm leading-relaxed max-w-lg">
                  A structured journey to build a strong Qur'an recitation foundation with tajweed, memorization, and meaning.
                </p>
              </div>
              <div className="flex md:flex-col gap-3 md:items-end text-sm text-brand-dark/80 shrink-0">
                <div className="flex items-center gap-2">
                  <BookOpen size={16} className="text-brand-blue" strokeWidth={1.6} />
                  <span className="font-semibold">15 Lessons</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-brand-blue" strokeWidth={1.6} />
                  <span className="font-semibold">~ 6 Weeks</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-brand-green/30">
              <Feature icon={Calendar} title="Live Classes" desc="Weekly interactive sessions" />
              <Feature icon={CheckSquare} title="Quizzes & Tests" desc="Track your progress regularly" />
              <Feature icon={Award} title="Certificate" desc="Earn a certificate upon completion" />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <button
              data-testid="join-invited-btn"
              className="flex-1 btn-pill green py-3 text-[15px]"
            >
              <UserPlus size={16} strokeWidth={1.7} /> Join invited community
            </button>
            <button
              data-testid="go-to-dashboard-btn"
              onClick={() => navigate("/dashboard")}
              className="flex-1 btn-pill ghost py-3 text-[15px]"
            >
              <Home size={16} strokeWidth={1.7} className="text-brand-dark/50" /> Go to dashboard
            </button>
          </div>

          <div className="bg-[#F7FBFC] rounded-xl border border-brand-green/20 p-4 flex items-center gap-3 text-sm text-brand-dark/80">
            <Info size={18} strokeWidth={1.6} className="text-brand-blue shrink-0" />
            <p>
              You can view and manage all your communities and courses from your{" "}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/dashboard");
                }}
                className="text-brand-dark font-bold underline decoration-brand-blue"
              >
                dashboard
              </a>
              .
            </p>
          </div>
        </div>

        {/* Support banner */}
        <div className="mt-8 bg-white rounded-[1.875em] border border-brand-green/30 shadow-sm p-6 flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto" data-testid="support-banner">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#F7FBFC] rounded-full flex items-center justify-center text-brand-dark/55 shrink-0">
              <Headphones size={20} strokeWidth={1.6} />
            </div>
            <div>
              <h4 className="font-bold text-brand-dark mb-1">Need help?</h4>
              <p className="text-sm text-brand-dark/70">
                If you believe this is a mistake or need assistance, our team is ready to help.
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-6 md:ps-6 md:border-s border-brand-green/20 w-full md:w-auto justify-end">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-green/30 rounded-full flex items-center justify-center text-brand-dark">
                <Phone size={14} strokeWidth={1.7} />
              </div>
              <div>
                <div className="font-bold text-brand-dark text-sm">+968 9123 4567</div>
                <div className="text-xs text-brand-dark/60">Available 9:00 AM – 6:00 PM (GST)</div>
              </div>
            </div>
            <button className="btn-pill ghost py-2.5 px-5 text-sm">
              <MessageCircle size={16} className="text-[#25D366]" strokeWidth={1.7} />
              Message us on WhatsApp
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

function Feature({ icon: Icon, title, desc }) {
  return (
    <div className="flex gap-3">
      <Icon size={18} strokeWidth={1.6} className="text-brand-blue mt-1 shrink-0" />
      <div>
        <h5 className="text-sm font-semibold text-brand-dark">{title}</h5>
        <p className="text-xs text-brand-dark/60 mt-1">{desc}</p>
      </div>
    </div>
  );
}
