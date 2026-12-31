"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, LoaderCircle } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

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

export function BusinessOnboardingForm({ tenantId }: { tenantId: string }) {
  const { language } = useLanguage();
  const am = language === "am";
  const router = useRouter();
  const [legalName, setLegalName] = useState("");
  const [tradeName, setTradeName] = useState("");
  const [legalForm, setLegalForm] = useState("UNKNOWN");
  const [establishmentDate, setEstablishmentDate] = useState("");
  const [regionCode, setRegionCode] = useState("");
  const [city, setCity] = useState("Addis Ababa");
  const [subCity, setSubCity] = useState("");
  const [woreda, setWoreda] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      const response = await fetch("/api/workspace/businesses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId, legalName, tradeName, legalForm, establishmentDate,
          jurisdiction: { countryCode: "ET", regionCode, city, subCity, woreda },
          preferredLanguage: language, timezone: "Africa/Addis_Ababa",
        }),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) throw new Error(payload?.error?.message || (am ? "መረጃውን ማስቀመጥ አልተቻለም።" : "The business profile could not be saved."));
      setSuccess(am ? "የንግድ መገለጫው ተፈጥሯል።" : "Business profile created successfully.");
      router.refresh();
      setLegalName(""); setTradeName(""); setLegalForm("UNKNOWN"); setEstablishmentDate("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : (am ? "ያልታወቀ ስህተት ተፈጥሯል።" : "An unexpected error occurred."));
    } finally {
      setSaving(false);
    }
  }

  const fieldClass = "mt-1.5 min-h-11 w-full rounded-lg border border-[#dce5de] bg-white px-3 text-sm text-[#17231f] outline-none transition placeholder:text-[#a1aca4] focus:border-[#438663] focus:ring-2 focus:ring-[#438663]/10";
  const labelClass = "text-xs font-semibold text-[#44534a]";
  return <form onSubmit={submit} className="rounded-2xl border border-[#e2e9e3] bg-white p-5 sm:p-7">
    <div className="mb-6"><div className="eyebrow">{am ? "የንግድ መገለጫ" : "Business profile"}</div><h2 className="mt-1 text-xl font-semibold">{am ? "የንግድ ሥራዎን ይመዝግቡ" : "Add a business"}</h2><p className="mt-1 text-sm leading-6 text-[#748078]">{am ? "እርግጠኛ ያልሆኑትን መረጃዎች ባዶ ይተዉ።" : "Enter only information you know. Leave uncertain details blank; do not guess."}</p></div>
    <div className="grid gap-5 sm:grid-cols-2">
      <label className={labelClass}>{am ? "ሕጋዊ ስም *" : "Legal name *"}<input required minLength={2} maxLength={220} value={legalName} onChange={e=>setLegalName(e.target.value)} className={fieldClass} placeholder={am ? "በምዝገባ ሰነድ ላይ ያለው ስም" : "Name as shown on registration documents"}/></label>
      <label className={labelClass}>{am ? "የንግድ ስም" : "Trade name"}<input maxLength={220} value={tradeName} onChange={e=>setTradeName(e.target.value)} className={fieldClass} placeholder={am ? "ካለ" : "If different from legal name"}/></label>
      <label className={labelClass}>{am ? "የሕጋዊ ድርጅት ዓይነት" : "Legal form"}<select value={legalForm} onChange={e=>setLegalForm(e.target.value)} className={fieldClass}>{legalForms.map(([value,en,amh])=><option key={value} value={value}>{am ? amh : en}</option>)}</select></label>
      <label className={labelClass}>{am ? "የተቋቋመበት ቀን" : "Establishment / registration date"}<input type="date" value={establishmentDate} onChange={e=>setEstablishmentDate(e.target.value)} className={fieldClass}/><span className="mt-1 block text-[11px] font-normal text-[#8a968e]">{am ? "በሰነድ የተረጋገጠ ከሆነ ቀኑን ያስገቡ።" : "Enter only if you have the date."}</span></label>
    </div>
    <div className="my-7 border-t border-[#edf0ed] pt-6"><h3 className="text-sm font-semibold">{am ? "የተመዘገበበት ቦታ" : "Registered location"}</h3><p className="mt-1 text-xs text-[#829087]">{am ? "አማራጭ መረጃዎች፤ ከማያውቁት ባዶ ይተዉ።" : "Optional details. Leave unknown fields empty."}</p><div className="mt-4 grid gap-5 sm:grid-cols-2">
      <label className={labelClass}>{am ? "ክልል / ከተማ አስተዳደር" : "Region / city administration"}<input value={regionCode} onChange={e=>setRegionCode(e.target.value)} className={fieldClass} placeholder="e.g. AA"/></label>
      <label className={labelClass}>{am ? "ከተማ" : "City"}<input value={city} onChange={e=>setCity(e.target.value)} className={fieldClass}/></label>
      <label className={labelClass}>{am ? "ክፍለ ከተማ" : "Sub-city"}<input value={subCity} onChange={e=>setSubCity(e.target.value)} className={fieldClass}/></label>
      <label className={labelClass}>{am ? "ወረዳ" : "Woreda"}<input value={woreda} onChange={e=>setWoreda(e.target.value)} className={fieldClass}/></label>
    </div></div>
    {success && <div role="status" className="mb-4 rounded-lg border border-[#d6e8da] bg-[#f1f8f2] p-3 text-xs font-medium text-[#28613e]">{success}</div>}
    {error && <div role="alert" className="mb-4 flex items-start gap-2 rounded-lg border border-[#f0d5d1] bg-[#fff6f4] p-3 text-xs leading-5 text-[#9a3d32]"><AlertCircle size={16} className="mt-0.5 shrink-0"/>{error}</div>}
    <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#edf0ed] pt-5 sm:flex-row"><button type="submit" disabled={saving || legalName.trim().length<2} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#176b4d] px-5 text-sm font-semibold text-white transition hover:bg-[#12583f] disabled:cursor-not-allowed disabled:opacity-55">{saving && <LoaderCircle size={16} className="animate-spin"/>}{saving ? (am ? "በማስቀመጥ ላይ…" : "Saving…") : (am ? "መገለጫ ፍጠር" : "Create business profile")}</button></div>
    <p className="mt-4 flex items-start gap-2 text-[11px] leading-5 text-[#859188]"><CheckCircle2 size={14} className="mt-0.5 shrink-0"/>{am ? "መረጃዎች በመጀመሪያ በተጠቃሚ የተሰጡ እንደሆኑ ይመዘገባሉ፤ ይህ የመንግስት ማረጋገጫ አይደለም።" : "Submitted facts are user-reported initially. This does not constitute government verification or approval."}</p>
  </form>;
}
