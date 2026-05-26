import React, { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { LayoutGrid, CalendarClock, Menu, X, GraduationCap, User2, LogOut } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { useApp } from "@/context/AppContext";

/* Top header — minimal white nav with hamburger drawer on mobile */
export default function DashboardHeader() {
  const { t, user } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  // Close drawer when route changes
  useEffect(() => setOpen(false), [location.pathname]);

  // Lock scroll while drawer open
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const links = [
    { to: "/dashboard", label: t("dashboard"), icon: LayoutGrid },
    { to: "/live-classes", label: t("liveClasses"), icon: CalendarClock },
  ];

  return (
    <>
      <header
        data-testid="dashboard-header"
        className="w-full bg-white sticky top-0 z-40 border-b border-brand-form-border/20"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-10 h-[64px] sm:h-[72px] flex items-center justify-between gap-3">
          {/* Brand tile */}
          <button
            onClick={() => navigate("/dashboard")}
            data-testid="brand-tile"
            className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-[0.75em] sm:rounded-[0.9em] bg-[#DAECB8] flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3 L4 8 L12 13 L20 8 Z" stroke="#0E0F11" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M4 12 L12 17 L20 12" stroke="#0E0F11" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M4 16 L12 21 L20 16" stroke="#0E0F11" strokeWidth="1.4" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="flex flex-col leading-tight items-start min-w-0">
              <span className="font-arabic text-[15px] sm:text-[18px] font-bold text-brand-dark truncate max-w-[160px] sm:max-w-none">
                مركز السلام الإسلامي
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-[0.15em] sm:tracking-[0.2em] text-brand-dark/55 font-semibold uppercase truncate max-w-[160px] sm:max-w-none">
                Al Salam Islamic Center
              </span>
            </div>
          </button>

          {/* Center nav — desktop only */}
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
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:block">
              <LanguageSwitcher variant="plain" />
            </div>
            <button
              onClick={() => navigate("/profile")}
              className="relative shrink-0"
              aria-label="Open profile"
            >
              <img
                alt="User Avatar"
                data-testid="header-avatar"
                src={user.avatar}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-white shadow-[0_2px_8px_-2px_rgba(0,0,0,0.15)] hover:border-brand-green transition-all duration-500"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#54643b] ring-2 ring-white" />
            </button>

            {/* Hamburger — mobile only */}
            <button
              data-testid="mobile-menu-toggle"
              onClick={() => setOpen(true)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-full border border-brand-form-border/30 hover:bg-brand-surface-soft transition-colors duration-500"
              aria-label="Open menu"
            >
              <Menu size={18} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          data-testid="mobile-drawer"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            style={{ animation: "fade-in 0.25s ease both" }}
          />
          <aside
            className="absolute top-0 right-0 bottom-0 w-[82%] max-w-[320px] bg-white shadow-xl flex flex-col"
            style={{ animation: "slide-in-right 0.32s cubic-bezier(0.22, 1, 0.36, 1) both" }}
          >
            <div className="flex items-center justify-between p-5 border-b border-brand-form-border/20">
              <span className="font-display text-lg uppercase tracking-wide">Menu</span>
              <button
                onClick={() => setOpen(false)}
                className="w-9 h-9 rounded-full hover:bg-brand-surface-soft flex items-center justify-center transition-colors duration-300"
                aria-label="Close menu"
                data-testid="mobile-menu-close"
              >
                <X size={18} strokeWidth={1.8} />
              </button>
            </div>

            <nav className="flex-1 p-4 space-y-1">
              {[
                { to: "/dashboard", label: t("dashboard"), icon: LayoutGrid },
                { to: "/my-courses", label: t("myCourses"), icon: GraduationCap },
                { to: "/live-classes", label: t("liveClasses"), icon: CalendarClock },
                { to: "/profile", label: t("profile"), icon: User2 },
              ].map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  data-testid={`drawer-${l.to.replace("/", "")}`}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-2xl text-[15px] font-medium transition-colors duration-300 ${
                      isActive
                        ? "bg-[#DAECB8]/45 text-brand-dark"
                        : "text-brand-dark/75 hover:bg-brand-surface-soft"
                    }`
                  }
                >
                  <l.icon size={18} strokeWidth={1.7} />
                  {l.label}
                </NavLink>
              ))}
            </nav>

            <div className="p-4 border-t border-brand-form-border/20 space-y-3">
              <div className="px-2 flex items-center justify-between">
                <span className="text-sm text-brand-dark/55">Language</span>
                <LanguageSwitcher variant="plain" />
              </div>
              <button
                onClick={() => {
                  setOpen(false);
                  navigate("/login");
                }}
                data-testid="drawer-logout"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#FAD8DF] text-brand-dark text-sm font-medium hover:bg-[#DAECB8] transition-colors duration-500"
              >
                <LogOut size={15} strokeWidth={1.7} />
                Log out
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
