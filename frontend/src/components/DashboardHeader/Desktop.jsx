import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LayoutGrid, CalendarClock } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import Logo from "@/components/Logo";
import { useApp } from "@/context/AppContext";

export default function DashboardHeaderDesktop() {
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
      <div className="max-w-[1200px] mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-10 h-[76px] flex items-center gap-3 sm:gap-4 lg:gap-6 overflow-hidden">
        <button
          onClick={() => navigate("/dashboard")}
          data-testid="brand-tile"
          className="flex items-center min-w-0 h-[60px] max-w-[min(42vw,220px)] sm:max-w-[200px] lg:max-w-[220px] transition-transform duration-500 hover:-translate-y-0.5"
          aria-label={t("brandShort")}
        >
          <Logo constrained />
        </button>

        <nav className="flex items-center justify-center gap-5 lg:gap-8 xl:gap-10 flex-1 min-w-0 shrink-0">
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

        <div className="flex items-center gap-3 lg:gap-4 shrink-0">
          <LanguageSwitcher variant="plain" />
          <button onClick={() => navigate("/profile")} className="relative shrink-0" aria-label={t("openProfile")}>
            <img
              alt="User Avatar"
              data-testid="header-avatar"
              src={user.avatar}
              className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm hover:border-brand-green transition-all duration-500"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#54643b] ring-2 ring-white" />
          </button>
        </div>
      </div>
    </header>
  );
}
