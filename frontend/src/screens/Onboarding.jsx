import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Globe,
  User,
  GraduationCap,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  Check,
  BookOpen,
  Scroll,
  Heart,
  Users,
  Moon,
} from "lucide-react";
import AuthHeader from "@/components/AuthHeader";
import { AmbientGlows } from "@/components/Decor";
import { interestPills } from "@/data/mockData";
import { useApp } from "@/context/AppContext";

const iconMap = {
  book: BookOpen,
  arabic: null,
  scroll: Scroll,
  heart: Heart,
  globe: Globe,
  moon: Moon,
  users: Users,
};

export default function Onboarding() {
  const { t, user, setUser, isRTL } = useApp();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(new Set(user.interests));

  const toggle = (k) => {
    const n = new Set(selected);
    if (n.has(k)) n.delete(k);
    else n.add(k);
    setSelected(n);
  };

  return (
    <div className="page-surface min-h-screen flex flex-col bg-[#F7FBFC]" data-testid="onboarding-screen">
      <AmbientGlows />
      <AuthHeader />

      <main className="flex-grow flex justify-center py-10 md:py-16 px-4 md:px-10 relative z-10">
        <div className="w-full max-w-[1200px]">
          <div className="bg-white rounded-[2em] shadow-[0_24px_60px_-32px_rgba(20,30,10,0.16)] border border-black/5 p-8 md:p-12" data-testid="onboarding-card">
            <h1 className="font-display text-[2.25rem] md:text-[3.4rem] leading-[1.02] text-brand-dark uppercase tracking-tight mb-10 md:mb-12">
              Set up your learning profile
            </h1>

            {/* Stepper */}
            <div className="relative mb-14 px-4">
              <div className="absolute top-4 start-0 end-0 h-0.5 bg-brand-gray-2 rounded-full -z-0">
                <div className="absolute top-0 start-0 h-full bg-brand-green w-1/2 rounded-full" />
              </div>
              <div className="flex justify-between items-start text-sm relative z-10">
                <Step active state="done" label="1. Welcome" />
                <Step active state="current" label="2. Your details" />
                <Step state="upcoming" label="3. Communities" />
              </div>
            </div>

            {/* Form grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8 mb-10">
              <Field label="Preferred language" icon={Globe}>
                <select
                  data-testid="lang-select"
                  defaultValue="English"
                  className="input-soft ps-10 text-sm appearance-none"
                >
                  <option>English</option>
                  <option>Arabic</option>
                </select>
                <ChevronCaret />
              </Field>
              <Field label="Student name" icon={User}>
                <input
                  type="text"
                  data-testid="name-input"
                  defaultValue={user.name}
                  placeholder="Enter your full name"
                  className="input-soft ps-10 text-sm"
                />
              </Field>

              <Field label="Gender" icon={User} helper="This helps us recommend gender-appropriate content.">
                <select
                  data-testid="gender-select"
                  defaultValue="Male"
                  className="input-soft ps-10 text-sm appearance-none"
                >
                  <option>Male</option>
                  <option>Female</option>
                </select>
                <ChevronCaret />
              </Field>

              <Field label="Current level" icon={GraduationCap} helper="Choose the level that best describes you.">
                <select
                  data-testid="level-select"
                  defaultValue=""
                  className="input-soft ps-10 text-sm appearance-none text-brand-form-border"
                >
                  <option value="" disabled>Select your level</option>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
                <ChevronCaret />
              </Field>
            </div>

            {/* Interests */}
            <div className="mb-12">
              <h3 className="text-[15px] font-semibold text-brand-dark mb-4 flex items-center gap-2">
                Learning interests <span className="font-normal text-brand-dark/55 text-sm">(select all that apply)</span>
              </h3>
              <div className="flex flex-wrap gap-3">
                {interestPills.map((p) => {
                  const Icon = iconMap[p.icon];
                  const isSelected = selected.has(p.key);
                  const bgMap = {
                    green: "border-brand-green/40 bg-brand-green/20",
                    pink: "border-brand-pink/50 bg-brand-pink/25",
                    blue: "border-brand-blue/50 bg-brand-blue/25",
                    peach: "border-brand-peach/50 bg-brand-peach/30",
                    gray: "border-brand-gray-2 bg-brand-surface-soft",
                  };
                  return (
                    <button
                      key={p.key}
                      onClick={() => toggle(p.key)}
                      data-testid={`interest-${p.key}`}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-500 text-[15px] font-medium text-brand-dark ${
                        bgMap[p.accent]
                      } ${isSelected ? "ring-2 ring-brand-green ring-offset-1 -translate-y-0.5" : "hover:-translate-y-0.5"}`}
                    >
                      {p.icon === "arabic" ? (
                        <span className="font-arabic font-bold text-brand-brown">الله</span>
                      ) : Icon ? (
                        <Icon size={16} strokeWidth={1.6} />
                      ) : null}
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Footer actions */}
            <div className="pt-6 border-t border-brand-form-border/30 flex flex-col sm:flex-row justify-between items-center gap-4">
              <button
                data-testid="onboarding-back-btn"
                onClick={() => navigate("/otp")}
                className="btn-pill ghost px-6 py-2.5 text-[15px]"
              >
                {isRTL ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
                Back
              </button>
              <button
                data-testid="onboarding-continue-btn"
                onClick={() => {
                  setUser((u) => ({ ...u, interests: Array.from(selected) }));
                  navigate("/communities");
                }}
                className="btn-pill green px-8 py-2.5 text-[15px]"
              >
                Continue
                {isRTL ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function Step({ state, label }) {
  const map = {
    done: (
      <div className="w-8 h-8 rounded-full bg-brand-green text-brand-dark flex items-center justify-center shadow-[0_0_0_4px_#fff] relative z-10">
        <Check size={16} strokeWidth={2.4} />
      </div>
    ),
    current: (
      <div className="w-8 h-8 rounded-full bg-white border-2 border-brand-blue text-brand-dark font-semibold flex items-center justify-center shadow-[0_0_0_4px_#fff] relative z-10">
        2
      </div>
    ),
    upcoming: (
      <div className="w-8 h-8 rounded-full bg-brand-gray-2 text-brand-gray font-medium flex items-center justify-center relative z-10">
        3
      </div>
    ),
  };
  return (
    <div className="flex flex-col items-center gap-3 w-1/3">
      {map[state]}
      <span
        className={`text-[15px] ${
          state === "upcoming" ? "text-brand-gray font-medium" : "text-brand-dark font-semibold"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function Field({ label, icon: Icon, helper, children }) {
  return (
    <div className="group">
      <label className="block text-[15px] font-semibold text-brand-dark mb-2">{label}</label>
      <div className="relative">
        <span className="absolute inset-y-0 start-0 ps-3 flex items-center text-brand-form-border pointer-events-none">
          <Icon size={18} strokeWidth={1.6} />
        </span>
        {children}
      </div>
      {helper && <p className="mt-2 text-xs text-brand-dark/55">{helper}</p>}
    </div>
  );
}

function ChevronCaret() {
  return (
    <span className="absolute inset-y-0 end-0 pe-3 flex items-center text-brand-form-border pointer-events-none">
      <ChevronDown size={16} strokeWidth={1.8} />
    </span>
  );
}
