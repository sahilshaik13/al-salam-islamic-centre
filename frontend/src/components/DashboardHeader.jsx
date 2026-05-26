import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LayoutGrid, CalendarClock } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { useApp } from "@/context/AppContext";

/* Minimal white header — green logo tile + 2 nav items + lang + avatar */
export default function DashboardHeader() {
  const { t, user } = useApp();
  const navigate = useNavigate();

  const links = [
    { to: "/dashboard", label: t("dashboard"), icon: LayoutGrid },
    { to: "/live-classes", label: t("liveClasses"), icon: CalendarClock },
  ];

  return (
    <header
      data-testid="dashboard-header"
      className="w-full bg-white sticky top-0 z-40 border-b border-brand-form-border/20"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 h-[76px] flex items-center justify-between gap-6">
        {/* Brand tile */}
        <button
          onClick={() => navigate("/dashboard")}
          data-testid="brand-tile"
          className="flex items-center gap-3 group"
        >
          <div className="w-11 h-11 rounded-[0.9em] bg-[#DAECB8] flex items-center justify-center shrink-0 transition-transform duration-700 ease-out group-hover:-translate-y-0.5">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3 L4 8 L12 13 L20 8 Z" stroke="#0E0F11" strokeWidth="1.4" strokeLinejoin="round" />
              <path d="M4 12 L12 17 L20 12" stroke="#0E0F11" strokeWidth="1.4" strokeLinejoin="round" />
              <path d="M4 16 L12 21 L20 16" stroke="#0E0F11" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="flex flex-col leading-tight items-start">
            <span className="font-arabic text-[18px] font-bold text-brand-dark">
              مركز السلام الإسلامي
            </span>
            <span className="text-[9px] tracking-[0.2em] text-brand-dark/55 font-semibold uppercase">
              Al Salam Islamic Center
            </span>
          </div>
        </button>

        {/* Center nav */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              data-testid={`nav-${l.to.replace("/", "")}`}
              className={({ isActive }) =>
                `flex items-center gap-2 text-[15px] font-medium transition-colors duration-500 relative ${
                  isActive ? "text-brand-dark" : "text-brand-dark/60 hover:text-brand-dark"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <l.icon size={17} strokeWidth={1.7} />
                  <span>{l.label}</span>
                  <span
                    className={`absolute -bottom-2 left-0 right-0 h-0.5 bg-[#DAECB8] rounded-full transition-all duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-4">
          <LanguageSwitcher variant="plain" />
          <button
            onClick={() => navigate("/profile")}
            className="relative shrink-0"
            aria-label="Open profile"
          >
            <img
              alt="User Avatar"
              data-testid="header-avatar"
              src={user.avatar}
              className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-[0_2px_8px_-2px_rgba(0,0,0,0.15)] hover:border-brand-green transition-all duration-700"
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#54643b] ring-2 ring-white" />
          </button>
        </div>
      </div>
    </header>
  );
}
