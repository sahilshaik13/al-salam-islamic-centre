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
import { interestLabelKey } from "@/lib/i18n";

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
  const { user, setUser, isRTL, t } = useApp();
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
            {t("setupProfile")}
          </h1>

          <div className="relative mb-4 onboarding-stepper-mobile">
            <div className="absolute top-3 start-0 end-0 h-0.5 bg-brand-gray-2 rounded-full -z-0">
              <div className="absolute top-0 start-0 h-full bg-brand-green w-1/2 rounded-full" />
            </div>
            <div className="flex justify-between items-start text-sm relative z-10">
              <Step state="done" label={t("stepWelcome")} />
              <Step state="current" label={t("stepDetails")} />
              <Step state="upcoming" label={t("stepCommunities")} />
            </div>
          </div>

          <div className="m-stack-md mb-4">
            <Field label={t("preferredLanguage")} icon={Globe}>
              <select data-testid="lang-select" defaultValue="English" className="input-soft text-sm appearance-none">
                <option>{t("english")}</option>
                <option>{t("arabicLang")}</option>
              </select>
              <ChevronCaret />
            </Field>
            <Field label={t("studentName")} icon={User}>
              <input type="text" data-testid="name-input" defaultValue={user.name} placeholder={t("namePlaceholder")} className="input-soft text-sm" />
            </Field>
            <Field label={t("gender")} icon={User} helper={t("genderHelp")}>
              <select data-testid="gender-select" defaultValue="Male" className="input-soft text-sm appearance-none">
                <option>{t("male")}</option>
                <option>{t("female")}</option>
              </select>
              <ChevronCaret />
            </Field>
            <Field label={t("currentLevel")} icon={GraduationCap} helper={t("levelHelp")}>
              <select data-testid="level-select" defaultValue="" className="input-soft text-sm appearance-none text-brand-form-border">
                <option value="" disabled>{t("selectLevel")}</option>
                <option>{t("beginner")}</option>
                <option>{t("intermediate")}</option>
                <option>{t("advanced")}</option>
              </select>
              <ChevronCaret />
            </Field>
          </div>

          <div className="mb-8">
            <h3 className="text-sm font-semibold text-brand-dark mb-3 flex flex-wrap items-center gap-1">
              {t("learningInterests")} <span className="font-normal text-brand-dark/55 text-xs">{t("selectApply")}</span>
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
                    {t(interestLabelKey(p.key))}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-5 border-t border-brand-form-border/30 flex flex-col gap-3">
            <button data-testid="onboarding-back-btn" onClick={() => navigate("/otp")} className="btn-pill ghost px-6 py-2.5 text-sm w-full">
              {isRTL ? <ArrowRight size={15} /> : <ArrowLeft size={15} />}
              {t("back")}
            </button>
            <button
              data-testid="onboarding-continue-btn"
              onClick={() => {
                setUser((u) => ({ ...u, interests: Array.from(selected) }));
                navigate("/communities");
              }}
              className="btn-pill green px-8 py-2.5 text-sm w-full"
            >
              {t("continue")}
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
    <div className="group field-with-icon">
      <label className="block text-sm font-semibold text-brand-dark mb-2">{label}</label>
      <div className="relative">
        <span className="field-icon-slot" aria-hidden="true">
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
    <span className="field-caret-slot" aria-hidden="true">
      <ChevronDown size={16} strokeWidth={1.8} />
    </span>
  );
}
