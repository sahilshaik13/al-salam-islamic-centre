import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from "react";
import { translations } from "@/lib/translations";
import { formatMessage, pickLocalized } from "@/lib/i18n";

const AppContext = createContext(null);

const initialUser = {
  isAuthed: false,
  name: "Ahmed bin Rashid",
  studentId: "MAS-2048",
  phone: "+968 9123 4567",
  gender: "male",
  language: "english",
  level: "intermediate",
  interests: ["quran", "hadith"],
  memberSince: "May 10, 2025",
  avatar:
    "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop&crop=faces",
};

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem("mas_lang") || "en");
  const [user, setUser] = useState(initialUser);
  const [enrolledCommunities, setEnrolledCommunities] = useState([]);

  useEffect(() => {
    localStorage.setItem("mas_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  }, []);

  const t = useCallback(
    (key, vars) => {
      const dict = translations[lang] || translations.en;
      const template = dict[key] ?? translations.en[key] ?? key;
      return vars ? formatMessage(template, vars) : template;
    },
    [lang]
  );

  const l = useCallback(
    (item, field) => pickLocalized(item, field, lang),
    [lang]
  );

  const login = useCallback(() => {
    setUser((u) => ({ ...u, isAuthed: true }));
  }, []);

  const logout = useCallback(() => {
    setUser((u) => ({ ...u, isAuthed: false }));
  }, []);

  const value = useMemo(
    () => ({
      lang,
      isRTL: lang === "ar",
      setLang,
      toggleLang,
      t,
      l,
      user,
      setUser,
      login,
      logout,
      enrolledCommunities,
      setEnrolledCommunities,
    }),
    [lang, t, l, user, login, logout, toggleLang, enrolledCommunities]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
