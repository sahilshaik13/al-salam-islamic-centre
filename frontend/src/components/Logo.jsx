import React from "react";
import { useApp } from "@/context/AppContext";

export default function Logo({ size = "md", showSubtitle = true, className = "" }) {
  const { lang } = useApp();
  const isAr = lang === "ar";

  const sizes = {
    sm: { icon: 36, ar: "text-[15px]", en: "text-[9px]" },
    md: { icon: 44, ar: "text-[18px]", en: "text-[10px]" },
    lg: { icon: 52, ar: "text-[22px]", en: "text-[11px]" },
  };
  const s = sizes[size];

  return (
    <div className={`flex items-center gap-3 ${className}`} data-testid="brand-logo">
      <svg
        width={s.icon}
        height={s.icon}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <defs>
          <radialGradient id="lg-g" cx="0.5" cy="0.45" r="0.6">
            <stop offset="0%" stopColor="#DAECB8" />
            <stop offset="60%" stopColor="#AEDBE1" />
            <stop offset="100%" stopColor="#FAD8DF" />
          </radialGradient>
        </defs>
        {/* Stem */}
        <line x1="24" y1="22" x2="24" y2="44" stroke="#0E0F11" strokeWidth="1.5" strokeLinecap="round" />
        {/* Three petals */}
        <circle cx="17" cy="14" r="7" fill="#DAECB8" opacity="0.92" />
        <circle cx="31" cy="14" r="7" fill="#FAD8DF" opacity="0.92" />
        <circle cx="24" cy="22" r="6" fill="#AEDBE1" opacity="0.92" />
        {/* Center accent */}
        <circle cx="24" cy="17" r="2.4" fill="#54643b" />
        {/* Base small leaf */}
        <path d="M22 44 Q24 41 26 44" stroke="#0E0F11" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
      <div className={`flex flex-col leading-tight ${isAr ? "items-end" : "items-start"}`}>
        <span className={`font-arabic ${s.ar} font-bold text-brand-dark`}>
          مركز السلام الإسلامي
        </span>
        {showSubtitle && (
          <span className={`${s.en} tracking-[0.18em] text-brand-dark/70 font-semibold uppercase mt-0.5`}>
            Al Salam Islamic Center
          </span>
        )}
      </div>
    </div>
  );
}
