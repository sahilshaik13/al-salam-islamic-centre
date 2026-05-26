import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, MessageCircle, Key, ShieldCheck, BookOpen } from "lucide-react";
import AuthHeader from "@/components/AuthHeader";
import { AmbientGlows } from "@/components/Decor";
import { useApp } from "@/context/AppContext";

export default function LoginMobile() {
  const { t, lang } = useApp();
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const isAr = lang === "ar";

  return (
    <div className="page-surface m-page-fill flex flex-col bg-[#F7FBFC]" data-testid="login-screen">
      <AmbientGlows />
      <AuthHeader />

      <main className="m-main-center m-page relative z-10 w-full">
        <div className="auth-card-mobile w-full bg-white border border-black/5 overflow-hidden" data-testid="login-card">
          <section className="px-3 pt-3 pb-3 text-center border-b border-gray-100">
            <h1 className="font-display m-title-page text-brand-dark mb-0.5 uppercase tracking-tight">{t("welcomeTo")}</h1>
            <h1 className="font-display m-title-section text-brand-dark mb-2 uppercase tracking-tight">
              <span className={isAr ? "font-arabic" : ""}>{t("welcomeBrand")}</span>
            </h1>
            <div className="bg-brand-surface-soft border border-gray-100 rounded-lg p-2 flex items-center gap-2 text-start w-full">
              <div className="w-8 h-8 rounded-full bg-brand-green/40 flex items-center justify-center shrink-0">
                <BookOpen size={15} strokeWidth={1.4} className="text-brand-dark" />
              </div>
              <p className="m-text-caption text-brand-dark/75">{t("welcomeBlurb")}</p>
            </div>
          </section>

          <section className="px-3 py-3">
            <label className="block m-text-body font-semibold text-brand-dark mb-1.5">{t("phoneNumber")}</label>
            <div className="phone-input-row flex flex-row rounded-[0.85em] border border-brand-form-border bg-white overflow-hidden focus-within:border-brand-green">
              <button type="button" className="country-btn flex items-center gap-1.5 shrink-0 px-2.5 bg-gray-50 border-e border-brand-form-border text-brand-dark text-sm font-medium" data-testid="country-code-btn">
                <span className="inline-flex w-6 h-4 rounded-sm overflow-hidden shrink-0 ring-1 ring-black/5">
                  <span className="w-1/3 bg-white" /><span className="w-1/3 bg-[#D81E1E]" /><span className="w-1/3 bg-[#157A3D]" />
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
                className="flex-1 min-w-0 px-3 py-3 bg-transparent text-brand-dark placeholder:text-brand-form-border focus:outline-none"
              />
            </div>
            <p className="text-xs text-brand-dark/60 mt-2">
              {t("weSendCode")} <span className="text-brand-dark font-bold">WhatsApp</span>
            </p>
            <button type="button" data-testid="continue-whatsapp-btn" onClick={() => navigate("/otp")} className="btn-pill green w-full mt-3">
              <MessageCircle size={16} strokeWidth={1.7} /> Continue with WhatsApp
            </button>
            <div className="my-3 flex items-center gap-2">
              <div className="flex-1 h-px bg-brand-form-border/40" /><span className="m-text-caption text-brand-dark/50">{t("or")}</span><div className="flex-1 h-px bg-brand-form-border/40" />
            </div>
            <button type="button" data-testid="use-access-code-btn" onClick={() => navigate("/access-code")} className="btn-pill ghost w-full">
              <Key size={14} strokeWidth={1.6} /> Use temporary access code
            </button>
            <div className="mt-3 flex items-start gap-1.5">
              <ShieldCheck size={14} strokeWidth={1.4} className="text-brand-dark/40 shrink-0 mt-0.5" />
              <p className="m-text-caption text-brand-dark/55">{t("secureInfo")}</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
