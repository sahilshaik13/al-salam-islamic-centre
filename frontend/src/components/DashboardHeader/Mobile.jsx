import React, { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { LayoutGrid, CalendarClock, Menu, X, GraduationCap, User2, LogOut } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useApp } from "@/context/AppContext";

export default function DashboardHeaderMobile() {
  const { t, user, lang } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header
        data-testid="dashboard-header"
        className="w-full bg-white sticky top-0 z-40 border-b border-brand-form-border/20"
      >
        <div className="mx-auto px-4 h-[56px] flex items-center justify-between gap-2 max-w-full">
          <button
            onClick={() => navigate("/dashboard")}
            data-testid="brand-tile"
            className="flex items-center gap-2 group shrink-0 min-w-0"
          >
            <div className="w-9 h-9 rounded-[0.75em] bg-[#DAECB8] flex items-center justify-center shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3 L4 8 L12 13 L20 8 Z" stroke="#0E0F11" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M4 12 L12 17 L20 12" stroke="#0E0F11" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="M4 16 L12 21 L20 16" stroke="#0E0F11" strokeWidth="1.4" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="flex flex-col leading-tight items-start min-w-0">
              <span className="font-arabic text-[14px] font-bold text-brand-dark truncate max-w-[140px]">
                {t("brandArabic")}
              </span>
              <span className="text-[7px] tracking-[0.12em] text-brand-dark/55 font-semibold uppercase truncate max-w-[140px]">
                {lang === "ar" ? t("brandShort") : t("brandShort")}
              </span>
            </div>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => navigate("/profile")}
              className="relative shrink-0"
              aria-label={t("openProfile")}
            >
              <img
                alt="User Avatar"
                data-testid="header-avatar"
                src={user.avatar}
                className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-sm"
              />
              <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-[#54643b] ring-2 ring-white" />
            </button>
            <button
              data-testid="mobile-menu-toggle"
              onClick={() => setOpen(true)}
              className="flex items-center justify-center w-9 h-9 rounded-full border border-brand-form-border/30"
              aria-label={t("openMenu")}
            >
              <Menu size={18} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50" data-testid="mobile-drawer" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="absolute top-0 right-0 bottom-0 w-[min(88%,300px)] bg-white shadow-xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-brand-form-border/20">
              <span className="font-display text-base uppercase tracking-wide">{t("menu")}</span>
              <button
                onClick={() => setOpen(false)}
                className="w-9 h-9 rounded-full flex items-center justify-center"
                aria-label={t("closeMenu")}
                data-testid="mobile-menu-close"
              >
                <X size={18} strokeWidth={1.8} />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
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
                    `flex items-center gap-3 px-4 py-3 rounded-2xl text-[15px] font-medium ${
                      isActive ? "bg-[#DAECB8]/45 text-brand-dark" : "text-brand-dark/75"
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
                <span className="text-sm text-brand-dark/55">{t("languageLabel")}</span>
                <LanguageSwitcher variant="plain" />
              </div>
              <button
                onClick={() => { setOpen(false); navigate("/login"); }}
                data-testid="drawer-logout"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#FAD8DF] text-brand-dark text-sm font-medium"
              >
                <LogOut size={15} strokeWidth={1.7} />
                {t("logout")}
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
