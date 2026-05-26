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

export default function OnboardingMobile() {
  const { user, setUser, isRTL } = useApp();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(new Set(user.interests));

  const toggle = (k) => {
    const n = new Set(selected);
    if (n.has(k)) n.delete(k);
    else n.add(k);
    setSelected(n);
  };

  return (
    <div className="page-surface bg-[#F7FBFC]" data-testid="onboarding-screen">
      <AmbientGlows />
      <AuthHeader />

      <main className="m-page relative z-10 w-full">
        <div className="auth-card-mobile w-full bg-white border border-black/5 p-3" data-testid="onboarding-card">
          <h1 className="font-display m-title-page text-brand-dark uppercase tracking-tight mb-3">
            Set up your learning profile
          </h1>

          <div className="relative mb-4 onboarding-stepper-mobile">
            <div className="absolute top-3 start-0 end-0 h-0.5 bg-brand-gray-2 rounded-full -z-0">
              <div className="absolute top-0 start-0 h-full bg-brand-green w-1/2 rounded-full" />
            </div>
            <div className="flex justify-between items-start text-sm relative z-10">
              <Step state="done" label="1. Welcome" />
              <Step state="current" label="2. Your details" />
              <Step state="upcoming" label="3. Communities" />
            </div>
          </div>

          <div className="m-stack-md mb-4">
            <Field label="Preferred language" icon={Globe}>
              <select data-testid="lang-select" defaultValue="English" className="input-soft ps-10 text-sm appearance-none">
                <option>English</option>
                <option>Arabic</option>
              </select>
              <ChevronCaret />
            </Field>
            <Field label="Student name" icon={User}>
              <input type="text" data-testid="name-input" defaultValue={user.name} placeholder="Enter your full name" className="input-soft ps-10 text-sm" />
            </Field>
            <Field label="Gender" icon={User} helper="This helps us recommend gender-appropriate content.">
              <select data-testid="gender-select" defaultValue="Male" className="input-soft ps-10 text-sm appearance-none">
                <option>Male</option>
                <option>Female</option>
              </select>
              <ChevronCaret />
            </Field>
            <Field label="Current level" icon={GraduationCap} helper="Choose the level that best describes you.">
              <select data-testid="level-select" defaultValue="" className="input-soft ps-10 text-sm appearance-none text-brand-form-border">
                <option value="" disabled>Select your level</option>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
              <ChevronCaret />
            </Field>
          </div>

          <div className="mb-8">
            <h3 className="text-sm font-semibold text-brand-dark mb-3 flex flex-wrap items-center gap-1">
              Learning interests <span className="font-normal text-brand-dark/55 text-xs">(select all that apply)</span>
            </h3>
            <div className="flex flex-wrap gap-2">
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
                    className={`interest-pill-mobile inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all duration-500 text-sm font-medium text-brand-dark ${bgMap[p.accent]} ${isSelected ? "ring-2 ring-brand-green ring-offset-1" : ""}`}
                  >
                    {p.icon === "arabic" ? (
                      <span className="font-arabic font-bold text-brand-brown">الله</span>
                    ) : Icon ? (
                      <Icon size={14} strokeWidth={1.6} />
                    ) : null}
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-5 border-t border-brand-form-border/30 flex flex-col gap-3">
            <button data-testid="onboarding-back-btn" onClick={() => navigate("/otp")} className="btn-pill ghost px-6 py-2.5 text-sm w-full">
              {isRTL ? <ArrowRight size={15} /> : <ArrowLeft size={15} />}
              Back
            </button>
            <button
              data-testid="onboarding-continue-btn"
              onClick={() => {
                setUser((u) => ({ ...u, interests: Array.from(selected) }));
                navigate("/communities");
              }}
              className="btn-pill green px-8 py-2.5 text-sm w-full"
            >
              Continue
              {isRTL ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

function Step({ state, label }) {
  const map = {
    done: (
      <div className="w-7 h-7 rounded-full bg-brand-green text-brand-dark flex items-center justify-center shadow-[0_0_0_3px_#fff] relative z-10">
        <Check size={14} strokeWidth={2.4} />
      </div>
    ),
    current: (
      <div className="w-7 h-7 rounded-full bg-white border-2 border-brand-blue text-brand-dark font-semibold flex items-center justify-center text-xs shadow-[0_0_0_3px_#fff] relative z-10">
        2
      </div>
    ),
    upcoming: (
      <div className="w-7 h-7 rounded-full bg-brand-gray-2 text-brand-gray font-medium flex items-center justify-center text-xs relative z-10">
        3
      </div>
    ),
  };
  return (
    <div className="flex flex-col items-center gap-2 w-1/3">
      {map[state]}
      <span className={`step-label text-xs ${state === "upcoming" ? "text-brand-gray font-medium" : "text-brand-dark font-semibold"}`}>{label}</span>
    </div>
  );
}

function Field({ label, icon: Icon, helper, children }) {
  return (
    <div className="group">
      <label className="block text-sm font-semibold text-brand-dark mb-2">{label}</label>
      <div className="relative">
        <span className="absolute inset-y-0 start-0 ps-3 flex items-center text-brand-form-border pointer-events-none">
          <Icon size={16} strokeWidth={1.6} />
        </span>
        {children}
      </div>
      {helper && <p className="mt-1.5 text-xs text-brand-dark/55">{helper}</p>}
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
