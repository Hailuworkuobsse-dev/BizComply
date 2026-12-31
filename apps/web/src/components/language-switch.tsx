"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "./language-provider";

export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();
  return (
    <button className="btn btn-secondary" type="button" onClick={() => setLanguage(language === "en" ? "am" : "en")} aria-label="Change language">
      <Languages size={16} aria-hidden="true" /> {language === "en" ? "አማርኛ" : "English"}
    </button>
  );
}