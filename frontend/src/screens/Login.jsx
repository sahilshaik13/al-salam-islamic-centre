import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, MessageCircle, Key, ShieldCheck, BookOpen } from "lucide-react";
import AuthHeader from "@/components/AuthHeader";
import { AmbientGlows, FloralDecor } from "@/components/Decor";
import { useApp } from "@/context/AppContext";

export default function Login() {
  const { t, lang } = useApp();
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const isAr = lang === "ar";

  return (
    <div className="page-surface min-h-screen flex flex-col bg-[#F7FBFC]" data-testid="login-screen">
      <AmbientGlows />
      <FloralDecor side="right" />
      <AuthHeader />

      <main className="flex-grow flex items-center justify-center p-4 md:p-10 relative z-10">
        <div
          className="w-full max-w-[1040px] bg-white rounded-[2.2em] shadow-[0_24px_60px_-32px_rgba(20,30,10,0.18)] border border-black/5 overflow-hidden grid grid-cols-1 md:grid-cols-2 transition-all duration-700 hover:-translate-y-1"
          data-testid="login-card"
        >
          {/* Left welcome panel */}
          <section className="p-10 lg:p-14 flex flex-col items-center justify-center text-center relative border-b md:border-b-0 md:border-r border-gray-100">
            <svg className="w-24 h-6 mb-8 opacity-25" viewBox="0 0 100 20" fill="none" aria-hidden="true">
              <path d="M50 10 C30 10 20 5 10 5 C20 15 30 15 50 10 Z M50 10 C70 10 80 5 90 5 C80 15 70 15 50 10 Z" stroke="#0E0F11" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M50 10 C45 5 40 0 50 0 C60 0 55 5 50 10 Z" fill="#0E0F11" fillOpacity="0.2" stroke="#0E0F11" strokeWidth="1" />
            </svg>

            <h1 className="font-display text-[2.25rem] md:text-[2.75rem] leading-[1.1] text-brand-dark mb-2 uppercase tracking-tight">
              {t("welcomeTo")}
            </h1>
            <h1 className="font-display text-[2.25rem] md:text-[2.75rem] leading-[1.05] text-brand-dark mb-10 uppercase tracking-tight">
              <span className={isAr ? "font-arabic" : ""}>{t("welcomeBrand")}</span>
            </h1>

            <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 text-start max-w-sm w-full shadow-[0_6px_24px_-12px_rgba(20,30,10,0.12)]">
              <div className="w-12 h-12 rounded-full bg-brand-green/40 flex items-center justify-center shrink-0">
                <BookOpen size={22} strokeWidth={1.4} className="text-brand-dark" />
              </div>
              <p className="text-sm text-brand-dark/75 leading-relaxed">{t("welcomeBlurb")}</p>
            </div>

            {/* Mosque silhouette */}
            <div className="absolute bottom-0 left-0 right-0 h-28 opacity-25 pointer-events-none">
              <svg viewBox="0 0 400 100" fill="none" preserveAspectRatio="none" className="w-full h-full">
                <path d="M0 100 L0 60 Q 50 50 100 75 T 200 65 T 300 80 T 400 55 L400 100 Z" stroke="#94A3B8" strokeWidth="1" fill="none" />
                <path d="M50 100 L50 30 L55 30 L55 100" stroke="#94A3B8" strokeWidth="1" />
                <circle cx="52.5" cy="25" r="3" stroke="#94A3B8" strokeWidth="1" fill="none" />
                <path d="M120 100 L120 75 Q 145 50 170 75 L170 100" stroke="#94A3B8" strokeWidth="1" fill="none" />
                <path d="M340 100 L340 78 Q 360 55 380 78 L380 100" stroke="#94A3B8" strokeWidth="1" fill="none" />
              </svg>
            </div>
          </section>

          {/* Right form panel */}
          <section className="p-10 lg:p-14 flex flex-col justify-center">
            <div className="max-w-sm mx-auto w-full">
              <label className="block text-[15px] font-semibold text-brand-dark mb-2.5">
                {t("phoneNumber")}
              </label>
              <div className="flex rounded-[1.1em] border border-brand-form-border bg-white overflow-hidden focus-within:border-brand-green transition-all duration-500">
                <button type="button" className="flex items-center gap-2 px-3 bg-gray-50 border-e border-brand-form-border text-brand-dark text-sm font-medium" data-testid="country-code-btn">
                  <span className="inline-flex w-6 h-4 rounded-sm overflow-hidden shrink-0 ring-1 ring-black/5">
                    <span className="w-1/3 bg-white" />
                    <span className="w-1/3 bg-[#D81E1E]" />
                    <span className="w-1/3 bg-[#157A3D]" />
                  </span>
                  +968
                  <ChevronDown size={14} strokeWidth={1.8} className="text-brand-form-border" />
                </button>
                <input
                  type="tel"
                  data-testid="phone-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t("phonePlaceholder")}
                  className="flex-1 px-4 py-3.5 bg-transparent text-brand-dark placeholder:text-brand-form-border focus:outline-none text-[15px]"
                />
              </div>

              <p className="text-xs text-brand-dark/60 mt-3">
                {t("weSendCode")}{" "}
                <span className="text-brand-dark font-bold">WhatsApp</span>
              </p>

              <button
                type="button"
                data-testid="continue-whatsapp-btn"
                onClick={() => navigate("/otp")}
                className="btn-pill green w-full mt-6 py-3.5 text-[15px] shadow-[0_8px_20px_-12px_rgba(124,175,26,0.45)]"
              >
                <MessageCircle size={18} strokeWidth={1.6} />
                Continue with WhatsApp
              </button>

              <div className="my-6 flex items-center gap-3">
                <div className="flex-1 h-px bg-brand-form-border/40" />
                <span className="text-xs text-brand-dark/50">{t("or")}</span>
                <div className="flex-1 h-px bg-brand-form-border/40" />
              </div>

              <button
                type="button"
                data-testid="use-access-code-btn"
                onClick={() => navigate("/access-code")}
                className="btn-pill ghost w-full py-3.5 text-[15px]"
              >
                <Key size={16} strokeWidth={1.6} />
                Use temporary access code
              </button>

              <div className="mt-8 flex items-start gap-3 justify-center text-center">
                <ShieldCheck size={18} strokeWidth={1.4} className="text-brand-dark/40 shrink-0 mt-0.5" />
                <p className="text-xs text-brand-dark/55 leading-relaxed max-w-[240px]">
                  {t("secureInfo")}
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
