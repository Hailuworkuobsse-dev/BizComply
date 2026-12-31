"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, LoaderCircle } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

type BusinessDraft = { id: string; legalName: string; tradeName: string; legalForm: string; registrationDate: string };

const legalForms = [
  ["SOLE_PROPRIETORSHIP", "Sole proprietorship", "የግል ንግድ"],
  ["PRIVATE_LIMITED_COMPANY", "Private limited company", "የግል የተወሰነ ኃላፊነት ማህበር"],
  ["SHARE_COMPANY", "Share company", "አክሲዮን ማህበር"],
  ["PARTNERSHIP", "Partnership", "ሽርክና"],
  ["COOPERATIVE", "Cooperative", "ህብረት ስራ ማህበር"],
  ["PUBLIC_ENTERPRISE", "Public enterprise", "የመንግስት ድርጅት"],
  ["OTHER", "Other", "ሌላ"],
  ["UNKNOWN", "Not sure yet", "እርግጠኛ አይደለሁም"],
] as const;

export function BusinessProfileEditor({ business }: { business: BusinessDraft }) {
  const { language } = useLanguage();
  const am = language === "am";
  const router = useRouter();
  const [legalName, setLegalName] = useState(business.legalName);
  const [tradeName, setTradeName] = useState(business.tradeName);
  const [legalForm, setLegalForm] = useState(business.legalForm);
  const [registrationDate, setRegistrationDate] = useState(business.registrationDate);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true); setError(""); setSuccess("");
    const payload: Record<string, string | null> = {
      legalName: legalName.trim(),
      tradeName: tradeName.trim() || null,
      legalForm,
      registrationDate: registrationDate || null,
    };
    try {
      const response = await fetch(`/api/workspace/businesses/${encodeURIComponent(business.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.error?.message || (am ? "መረጃውን ማዘመን አልተቻለም።" : "The profile could not be updated."));
      setSuccess(am ? "የንግድ መገለጫው ተዘምኗል።" : "Business profile updated.");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : (am ? "ያልታወቀ ስህተት ተፈጥሯል።" : "An unexpected error occurred."));
    } finally {
      setSaving(false);
    }
  }

  const fieldClass = "mt-1.5 min-h-11 w-full rounded-lg border border-[#dce5de] bg-white px-3 text-sm text-[#17231f] outline-none transition focus:border-[#438663] focus:ring-2 focus:ring-[#438663]/10";
  const labelClass = "text-xs font-semibold text-[#44534a]";
  return <form onSubmit={submit} className="rounded-2xl border border-[#e2e9e3] bg-white p-5 sm:p-7">
    <div className="mb-5"><div className="eyebrow">{am ? "የመገለጫ አስተዳደር" : "Profile management"}</div><h2 className="mt-1 text-xl font-semibold">{am ? "መረጃዎችን ያስተካክሉ" : "Edit business details"}</h2></div>
    <div className="grid gap-5 sm:grid-cols-2">
      <label className={labelClass}>{am ? "ሕጋዊ ስም" : "Legal name"}<input required minLength={2} maxLength={220} value={legalName} onChange={e=>setLegalName(e.target.value)} className={fieldClass}/></label>
      <label className={labelClass}>{am ? "የንግድ ስም" : "Trade name"}<input maxLength={220} value={tradeName} onChange={e=>setTradeName(e.target.value)} className={fieldClass}/></label>
      <label className={labelClass}>{am ? "የሕጋዊ ድርጅት ዓይነት" : "Legal form"}<select value={legalForm} onChange={e=>setLegalForm(e.target.value)} className={fieldClass}>{legalForms.map(([value,en,amh])=><option key={value} value={value}>{am ? amh : en}</option>)}</select></label>
      <label className={labelClass}>{am ? "የምዝገባ ቀን" : "Registration date"}<input type="date" value={registrationDate} onChange={e=>setRegistrationDate(e.target.value)} className={fieldClass}/></label>
    </div>
    {success && <div role="status" className="mt-5 flex items-center gap-2 rounded-lg border border-[#d6e8da] bg-[#f1f8f2] p-3 text-xs font-medium text-[#28613e]"><CheckCircle2 size={15}/>{success}</div>}
    {error && <div role="alert" className="mt-5 flex items-start gap-2 rounded-lg border border-[#f0d5d1] bg-[#fff6f4] p-3 text-xs leading-5 text-[#9a3d32]"><AlertCircle size={16} className="mt-0.5 shrink-0"/>{error}</div>}
    <div className="mt-5 flex justify-end"><button type="submit" disabled={saving || legalName.trim().length<2} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#176b4d] px-5 text-sm font-semibold text-white transition hover:bg-[#12583f] disabled:cursor-not-allowed disabled:opacity-55">{saving && <LoaderCircle size={16} className="animate-spin"/>}{saving ? (am ? "በማዘመን ላይ…" : "Saving…") : (am ? "ለውጦችን አስቀምጥ" : "Save changes")}</button></div>
    <p className="mt-4 text-[11px] leading-5 text-[#859188]">{am ? "የተሻሻሉ መረጃዎች በተጠቃሚ የተሰጡ እንደሆኑ ይቆጠራሉ፤ የመንግስት ማረጋገጫ አይደሉም።" : "Changes remain user-reported unless independently verified through an approved evidence workflow."}</p>
  </form>;
}
