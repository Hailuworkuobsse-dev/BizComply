"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, LoaderCircle, MapPin, Pencil, Plus, X } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

type Location = {
  id: string;
  locationType: string;
  region?: string | null;
  city?: string | null;
  subCity?: string | null;
  woreda?: string | null;
  kebele?: string | null;
  addressText?: string | null;
  isPrimary?: boolean;
  verification?: string;
};

type Draft = { locationType: string; region: string; city: string; subCity: string; woreda: string; kebele: string; addressText: string; isPrimary: boolean };
const emptyDraft: Draft = { locationType: "REGISTERED", region: "", city: "", subCity: "", woreda: "", kebele: "", addressText: "", isPrimary: false };
const typeLabels: Record<string, [string, string]> = {
  REGISTERED: ["Registered address", "የተመዘገበበት አድራሻ"],
  HEAD_OFFICE: ["Head office", "ዋና መሥሪያ ቤት"],
  BRANCH: ["Branch", "ቅርንጫፍ"],
  FACTORY: ["Factory", "ፋብሪካ"],
  WAREHOUSE: ["Warehouse", "መጋዘን"],
  OTHER: ["Other", "ሌላ"],
};

export function LocationsPanel({ businessId }: { businessId: string }) {
  const { language } = useLanguage();
  const am = language === "am";
  const [locations, setLocations] = useState<Location[]>([]);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await fetch(`/api/workspace/businesses/${encodeURIComponent(businessId)}/locations`, { cache: "no-store" });
      const payload = await response.json().catch(() => null);
      if (!response.ok) throw new Error(payload?.error?.message || "Could not load business locations.");
      setLocations(Array.isArray(payload?.data) ? payload.data : []);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load business locations.");
    } finally { setLoading(false); }
  }, [businessId]);

  useEffect(() => { void load(); }, [load]);

  function edit(location: Location) {
    setEditingId(location.id);
    setDraft({ locationType: location.locationType, region: location.region ?? "", city: location.city ?? "", subCity: location.subCity ?? "", woreda: location.woreda ?? "", kebele: location.kebele ?? "", addressText: location.addressText ?? "", isPrimary: Boolean(location.isPrimary) });
    setNotice(""); setError("");
  }

  function reset() { setEditingId(null); setDraft(emptyDraft); }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError(""); setNotice("");
    const payload = { ...draft, region: draft.region || null, city: draft.city || null, subCity: draft.subCity || null, woreda: draft.woreda || null, kebele: draft.kebele || null, addressText: draft.addressText || null };
    try {
      const url = editingId ? `/api/workspace/businesses/${encodeURIComponent(businessId)}/locations/${encodeURIComponent(editingId)}` : `/api/workspace/businesses/${encodeURIComponent(businessId)}/locations`;
      const response = await fetch(url, { method: editingId ? "PATCH" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.error?.message || "Could not save this location.");
      reset(); setNotice(am ? "የአድራሻ መረጃው ተቀምጧል።" : "Location saved."); await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save this location.");
    } finally { setSaving(false); }
  }

  const fieldClass = "mt-1.5 min-h-10 w-full rounded-lg border border-[#dce5de] bg-white px-3 text-sm text-[#17231f] outline-none focus:border-[#438663] focus:ring-2 focus:ring-[#438663]/10";
  const labelClass = "text-xs font-semibold text-[#44534a]";
  const locationTitle = (type: string) => typeLabels[type]?.[am ? 1 : 0] ?? type;
  return <section className="rounded-2xl border border-[#e2e9e3] bg-white p-5 sm:p-7">
    <div className="flex flex-wrap items-start justify-between gap-3"><div><div className="eyebrow">{am ? "የአድራሻ መዝገቦች" : "Location records"}</div><h2 className="mt-1 text-xl font-semibold">{am ? "የንግድ ቦታዎች" : "Business locations"}</h2><p className="mt-1 text-xs text-[#829087]">{am ? "የተመዘገበ አድራሻ፣ ዋና መሥሪያ ቤት፣ ቅርንጫፍ ወይም የሥራ ቦታ።" : "Keep registered, head-office and operating addresses as separate records."}</p></div><span className="rounded-full bg-[#f1f5f2] px-3 py-1 text-xs font-semibold text-[#607067]">{locations.length} {am ? "ቦታዎች" : "locations"}</span></div>
    {error && <div role="alert" className="mt-4 flex gap-2 rounded-lg border border-[#f0d5d1] bg-[#fff6f4] p-3 text-xs text-[#9a3d32]"><AlertCircle size={15}/>{error}</div>}
    {notice && <div role="status" className="mt-4 flex gap-2 rounded-lg border border-[#d6e8da] bg-[#f1f8f2] p-3 text-xs text-[#28613e]"><CheckCircle2 size={15}/>{notice}</div>}
    <div className="mt-5 space-y-3">{loading ? <p className="text-sm text-[#829087]">{am ? "በመጫን ላይ…" : "Loading locations…"}</p> : locations.length === 0 ? <p className="rounded-xl border border-dashed border-[#dce5de] p-5 text-sm text-[#829087]">{am ? "ገና የተመዘገበ ቦታ የለም።" : "No location records have been added."}</p> : locations.map(location => <article key={location.id} className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-[#e6ece7] p-4"><div className="flex gap-3"><MapPin size={17} className="mt-0.5 text-[#438663]"/><div><p className="text-sm font-semibold">{locationTitle(location.locationType)} {location.isPrimary && <span className="ml-1 text-[10px] text-[#176b4d]">• {am ? "ዋና" : "Primary"}</span>}</p><p className="mt-1 text-xs leading-5 text-[#758178]">{[location.addressText, location.kebele, location.woreda, location.subCity, location.city, location.region].filter(Boolean).join(", ") || "—"}</p><p className="mt-1 text-[10px] text-[#8a968e]">{am ? "የማረጋገጫ ሁኔታ" : "Verification"}: {location.verification ?? (am ? "በተጠቃሚ የተገለጸ" : "User-reported")}</p></div></div><button type="button" onClick={()=>edit(location)} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#dce5de] px-3 text-xs font-semibold text-[#526158] hover:bg-[#f5f8f5]"><Pencil size={13}/>{am ? "አስተካክል" : "Edit"}</button></article>)}</div>
    <form onSubmit={submit} className="mt-6 border-t border-[#edf0ed] pt-5"><div className="flex items-center justify-between gap-3"><h3 className="text-sm font-semibold">{editingId ? (am ? "ቦታ አስተካክል" : "Edit location") : (am ? "አዲስ ቦታ ጨምር" : "Add a location")}</h3>{editingId && <button type="button" onClick={reset} className="inline-flex items-center gap-1 text-xs text-[#758178]"><X size={13}/>{am ? "ሰርዝ" : "Cancel"}</button>}</div><div className="mt-4 grid gap-4 sm:grid-cols-2">
      <label className={labelClass}>{am ? "የቦታ ዓይነት" : "Location type"}<select className={fieldClass} value={draft.locationType} onChange={e=>setDraft({...draft,locationType:e.target.value})}>{Object.entries(typeLabels).map(([value,labels])=><option key={value} value={value}>{labels[am ? 1 : 0]}</option>)}</select></label>
      <label className={labelClass}>{am ? "ክልል / ከተማ አስተዳደር" : "Region / city administration"}<input className={fieldClass} maxLength={120} value={draft.region} onChange={e=>setDraft({...draft,region:e.target.value})}/></label>
      <label className={labelClass}>{am ? "ከተማ" : "City"}<input className={fieldClass} maxLength={120} value={draft.city} onChange={e=>setDraft({...draft,city:e.target.value})}/></label>
      <label className={labelClass}>{am ? "ክፍለ ከተማ" : "Sub-city"}<input className={fieldClass} maxLength={120} value={draft.subCity} onChange={e=>setDraft({...draft,subCity:e.target.value})}/></label>
      <label className={labelClass}>{am ? "ወረዳ" : "Woreda"}<input className={fieldClass} maxLength={120} value={draft.woreda} onChange={e=>setDraft({...draft,woreda:e.target.value})}/></label>
      <label className={labelClass}>{am ? "ቀበሌ" : "Kebele"}<input className={fieldClass} maxLength={120} value={draft.kebele} onChange={e=>setDraft({...draft,kebele:e.target.value})}/></label>
      <label className={`${labelClass} sm:col-span-2`}>{am ? "ዝርዝር አድራሻ" : "Street / building / additional address"}<input className={fieldClass} maxLength={500} value={draft.addressText} onChange={e=>setDraft({...draft,addressText:e.target.value})}/></label>
    </div><label className="mt-4 flex items-center gap-2 text-xs font-medium text-[#526158]"><input type="checkbox" checked={draft.isPrimary} onChange={e=>setDraft({...draft,isPrimary:e.target.checked})} className="h-4 w-4 accent-[#176b4d]"/>{am ? "ዋና አድራሻ አድርግ" : "Set as primary location"}</label><div className="mt-5 flex justify-end"><button type="submit" disabled={saving || ![draft.region,draft.city,draft.subCity,draft.woreda,draft.kebele,draft.addressText].some(value=>value.trim())} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#176b4d] px-4 text-xs font-semibold text-white disabled:opacity-50">{saving ? <LoaderCircle size={14} className="animate-spin"/> : <Plus size={14}/>}{saving ? (am ? "በማስቀመጥ ላይ…" : "Saving…") : (am ? "ቦታ አስቀምጥ" : "Save location")}</button></div></form>
  </section>;
}
