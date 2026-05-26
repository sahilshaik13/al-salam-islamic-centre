import React from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Search, Bell } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { useApp } from "@/context/AppContext";

/* Dashboard / Markaz header: dark-green sticky top bar (matches screen 07) */
export default function DashboardHeader() {
  const { t, user } = useApp();
  const navigate = useNavigate();
  const loc = useLocation();

  const links = [
    { to: "/dashboard", label: t("dashboard") },
    { to: "/my-courses", label: t("myCourses") },
    { to: "/live-classes", label: t("liveClasses") },
  ];

  return (
    <header
      data-testid="dashboard-header"
      className="w-full bg-[#54643b] text-white sticky top-0 z-40 shadow-[0_1px_0_rgba(0,0,0,0.06)]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 h-[72px] flex items-center justify-between gap-6">
        <button
          onClick={() => navigate("/dashboard")}
          className="font-display text-[18px] md:text-[22px] tracking-[0.08em] uppercase hover:opacity-90 transition-opacity duration-700"
          data-testid="brand-title"
        >
          MARKAZ AL SALAM ACADEMY
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              data-testid={`nav-${l.to.replace("/", "")}`}
              className={({ isActive }) =>
                `text-[15px] font-medium capitalize transition-all duration-500 relative ${
                  isActive
                    ? "text-white"
                    : "text-white/75 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 right-0 h-0.5 bg-[#DAECB8] rounded-full transition-all duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
          <span className="text-[15px] font-medium text-white/75 cursor-default capitalize">
            {t("schedule")}
          </span>
        </nav>

        <div className="flex items-center gap-3 md:gap-5">
          <button
            data-testid="header-search"
            className="text-white/85 hover:text-white transition-colors duration-500"
            aria-label="Search"
          >
            <Search size={18} strokeWidth={1.6} />
          </button>
          <button
            data-testid="header-bell"
            className="text-white/85 hover:text-white transition-colors duration-500 relative"
            aria-label="Notifications"
          >
            <Bell size={18} strokeWidth={1.6} />
            <span className="absolute -top-0.5 -right-1 w-1.5 h-1.5 rounded-full bg-[#FAD8DF]" />
          </button>
          <div className="hidden lg:block scale-90 origin-right">
            <LanguageSwitcher />
          </div>
          <img
            alt="User Avatar"
            data-testid="header-avatar"
            onClick={() => navigate("/profile")}
            src={user.avatar}
            className="w-9 h-9 rounded-full object-cover border-2 border-[#DAECB8] cursor-pointer hover:border-white transition-all duration-500"
          />
        </div>
      </div>
    </header>
  );
}
