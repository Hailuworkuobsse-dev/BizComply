"use client";

import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Brand } from "@/components/brand";
import { LoginForm } from "@/features/auth/login-form";
import { LanguageSwitch } from "@/components/language-switch";
import { useLanguage } from "@/components/language-provider";

export default function LoginPage() {
  const { t } = useLanguage();
  return <main className="grid min-h-screen bg-white lg:grid-cols-[1fr_.85fr]">
    <section className="flex flex-col px-7 py-8 sm:px-12 lg:px-20"><div className="flex items-center justify-between"><Brand/><LanguageSwitch/></div><div className="mx-auto my-auto w-full max-w-[420px] py-16"><Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-[#6b786f]"><ArrowLeft size={15}/> {t("backHome")}</Link><div className="eyebrow">{t("welcomeBack")}</div><h1 className="mt-3 text-4xl font-semibold tracking-[-.05em]">{t("signInTitle")}</h1><p className="mt-3 text-sm leading-6 text-[#6b786f]">{t("signInDescription")}</p><LoginForm/><p className="mt-8 text-xs leading-5 text-[#78857d]">{t("noPasswordStorage")}</p></div></section>
    <aside className="hidden flex-col justify-between bg-[#123f31] p-12 text-white lg:flex"><div className="max-w-[480px] pt-12"><ShieldCheck size={32} className="text-[#9bd1b5]"/><h2 className="mt-8 text-4xl font-semibold leading-tight tracking-[-.04em]">Keep important business responsibilities in view.</h2><p className="mt-5 leading-7 text-[#c5dacf]">A clearer way to organize business information, obligations, evidence, and follow-up.</p></div><div className="text-xs text-[#b5cfc0]">Secure access · Clear sources · Practical workflows</div></aside>
  </main>;
}
