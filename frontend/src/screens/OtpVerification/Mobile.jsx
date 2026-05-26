import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MessageCircle, Clock, RotateCw, Phone, Key, LifeBuoy } from "lucide-react";
import AuthHeader from "@/components/AuthHeader";
import { AmbientGlows } from "@/components/Decor";
import { useApp } from "@/context/AppContext";

export default function OtpVerificationMobile() {
  const { t } = useApp();
  const navigate = useNavigate();
  const [code, setCode] = useState(["", "2", "3", "4", "5", "6"]);
  const inputs = useRef([]);
  const [seconds, setSeconds] = useState(45);

  useEffect(() => {
    if (seconds <= 0) return;
    const id = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [seconds]);

  const onChange = (i, v) => {
    if (!/^[0-9]?$/.test(v)) return;
    const next = [...code];
    next[i] = v;
    setCode(next);
    if (v && i < 5) inputs.current[i + 1]?.focus();
  };

  return (
    <div className="page-surface m-page-fill flex flex-col bg-[#F7FBFC]" data-testid="otp-screen">
      <AmbientGlows />
      <AuthHeader />
      <main className="m-main-center m-page relative z-10">
        <div className="auth-card-mobile w-full bg-white border border-black/5 text-center" data-testid="otp-card">
          <div className="w-11 h-11 mx-auto bg-brand-green/40 rounded-full flex items-center justify-center mb-3 mt-3">
            <MessageCircle size={20} strokeWidth={1.6} className="text-brand-dark" />
          </div>
          <h2 className="font-display m-title-page text-brand-dark mb-1.5 px-3">{t("verifyWA")}</h2>
          <p className="text-xs text-brand-dark/65 mb-1 px-3">{t("weSentTo")}</p>
          <p className="text-base font-semibold text-brand-dark mb-2">+968 9xxx xxxx</p>
          <button type="button" data-testid="change-phone-btn-top" onClick={() => navigate("/login")} className="text-xs text-brand-dark/70 underline mb-5">
            Change phone number
          </button>
          <div className="otp-row flex justify-between mx-auto mb-5 px-2">
            {code.map((v, i) => (
              <input key={i} ref={(el) => (inputs.current[i] = el)} value={v} onChange={(e) => onChange(i, e.target.value)} maxLength={1} inputMode="numeric" data-testid={`otp-input-${i}`} className="otp-box" />
            ))}
          </div>
          <div className="flex flex-col items-center gap-1 text-xs text-brand-dark/65 mb-5 px-3">
            <div className="flex items-center gap-1.5"><Clock size={14} /><span>{t("didntReceive")}</span></div>
            <span>{t("resendIn")} <strong className="text-brand-dark">00:{seconds.toString().padStart(2, "0")}</strong></span>
          </div>
          <div className="px-4">
            <button type="button" data-testid="verify-code-btn" onClick={() => navigate("/onboarding")} className="btn-pill green w-full py-3 text-sm mb-4">Verify code</button>
            <div className="flex flex-col gap-2 mb-5">
              <button type="button" data-testid="resend-btn" className="btn-pill ghost py-2.5 text-sm" onClick={() => setSeconds(45)}><RotateCw size={14} /> {t("resendCode")}</button>
              <button type="button" data-testid="change-phone-btn" onClick={() => navigate("/login")} className="btn-pill ghost py-2.5 text-sm"><Phone size={14} /> Change phone number</button>
            </div>
            <div className="border-t border-brand-form-border/40 pt-4 space-y-3 pb-4">
              <button type="button" data-testid="otp-use-access-code-btn" onClick={() => navigate("/access-code")} className="w-full text-sm font-medium text-brand-dark underline"><Key size={14} className="inline me-1" /> Use temporary access code</button>
              <button type="button" data-testid="contact-support-btn" className="btn-pill ghost w-full py-2.5 text-sm"><LifeBuoy size={14} /> Contact Support</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
