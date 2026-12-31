"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { messages, type Language, type MessageKey } from "@/lib/i18n/messages";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: MessageKey) => string;
};
const LanguageContext = createContext<LanguageContextValue | null>(null);
const preferenceKey = "bizcomply-language";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem(preferenceKey);
    if (saved === "en" || saved === "am") setLanguage(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem(preferenceKey, language);
  }, [language]);

  const value = useMemo(
    () => ({ language, setLanguage, t: (key: MessageKey) => messages[language][key] }),
    [language],
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
