"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "./language-provider";

export function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <button className="btn btn-secondary" type="button" onClick={() => setLanguage(language === "en" ? "am" : "en")} aria-label={t("switchLanguage")} lang={language === "en" ? "am" : "en"}>
      <Languages size={16} aria-hidden="true" /> {language === "en" ? t("amharic") : t("english")}
    </button>
  );
}
