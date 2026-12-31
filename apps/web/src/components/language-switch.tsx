"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "./language-provider";

export function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage();
  const nextLanguage = language === "en" ? "am" : "en";
  return (
    <button
      className="btn btn-secondary"
      type="button"
      onClick={() => setLanguage(nextLanguage)}
      aria-label={t("language")}
      lang={nextLanguage}
    >
      <Languages size={16} aria-hidden="true" /> {t(nextLanguage === "en" ? "english" : "amharic")}
    </button>
  );
}
