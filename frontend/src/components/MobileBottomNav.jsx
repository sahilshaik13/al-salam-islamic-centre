import React, { useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { LayoutGrid, CalendarClock, GraduationCap, User2 } from "lucide-react";
import { useApp } from "@/context/AppContext";

/* Fixed bottom tab bar — visible on mobile only. */
export default function MobileBottomNav() {
  const { t } = useApp();
  const location = useLocation();

  useEffect(() => {
    document.body.classList.add("has-bottom-nav");
    return () => document.body.classList.remove("has-bottom-nav");
  }, []);

  const tabs = [
    { to: "/dashboard", label: t("home"), icon: LayoutGrid },
    { to: "/my-courses", label: t("myCourses"), icon: GraduationCap },
    { to: "/live-classes", label: t("liveClasses"), icon: CalendarClock },
    { to: "/profile", label: t("profile"), icon: User2 },
  ];

  // Highlight the relevant tab even when on nested routes
  const isActive = (to) => {
    if (to === "/my-courses") return location.pathname.startsWith("/course") || location.pathname === "/my-courses";
    return location.pathname === to;
  };

  return (
    <nav className="mobile-bottom-nav" data-testid="mobile-bottom-nav">
      <div className="flex items-center justify-around w-full max-w-full">
        {tabs.map((tab) => {
          const active = isActive(tab.to);
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              data-testid={`mobile-nav-${tab.to.replace("/", "")}`}
              className="flex flex-col items-center justify-center gap-0.5 flex-1 min-w-0 py-0.5 transition-transform duration-300 active:scale-95"
            >
              <span
                className={`flex items-center justify-center w-8 h-7 rounded-xl transition-all duration-500 ${
                  active ? "bg-[#DAECB8] text-brand-dark" : "text-brand-dark/55"
                }`}
              >
                <tab.icon size={16} strokeWidth={1.7} />
              </span>
              <span
                className={`text-[9px] font-medium leading-none truncate max-w-full px-0.5 transition-colors duration-500 ${
                  active ? "text-brand-dark" : "text-brand-dark/55"
                }`}
              >
                {tab.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
