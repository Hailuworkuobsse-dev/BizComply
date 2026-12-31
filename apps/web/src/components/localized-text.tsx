"use client";

import { useLanguage } from "@/components/language-provider";
import type { MessageKey } from "@/lib/i18n/messages";

export function LocalizedText({ messageKey }: { messageKey: MessageKey }) {
  const { t } = useLanguage();
  return <>{t(messageKey)}</>;
}
