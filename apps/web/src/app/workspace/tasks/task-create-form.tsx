"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/language-provider";

export function TaskCreateForm({ businessId }: { businessId: string }) {
  const router = useRouter();
  const { language } = useLanguage();
  const am = language === "am";
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("NORMAL");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError(""); setNotice("");
    try {
      const response = await fetch(`/api/workspace/businesses/${encodeURIComponent(businessId)}/tasks`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, dueDate, priority }),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) throw new Error(payload?.error?.message || "Task creation is not available.");
      setTitle(""); setDescription(""); setDueDate(""); setPriority("NORMAL");
      setNotice(am ? "ተግባሩ በተሳካ ሁኔታ ተፈጥሯል።" : "Task created.");
      router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "The task could not be created."); }
    finally { setSaving(false); }
  }
  const field = "mt-1.5 min-h-10 w-full rounded-lg border border-[#dce5de] bg-white px-3 text-sm outline-none focus:border-[#438663] focus:ring-2 focus:ring-[#438663]/10";
  const label = "text-xs font-semibold text-[#44534a]";
  return <section className="rounded-2xl border border-[#e2e9e3] bg-white p-5 sm:p-6">
    <h2 className="text-lg font-semibold">{am ? "አዲስ ተግባር ፍጠር" : "Create a task"}</h2>
    <p className="mt-1 text-xs text-[#829087]">{am ? "የተግባር መረጃው በአገልጋዩ ከተረጋገጠ በኋላ ይቀመጣል።" : "The backend remains responsible for authorization and valid task state."}</p>
    {error && <p role="alert" className="mt-3 rounded-lg bg-[#fff5f3] p-3 text-xs text-[#a13f35]">{error}</p>}
    {notice && <p role="status" className="mt-3 rounded-lg bg-[#f0f7f1] p-3 text-xs text-[#28613e]">{notice}</p>}
    <form onSubmit={submit} className="mt-4 grid gap-4 sm:grid-cols-2">
      <label className={label}>{am ? "የተግባር ርዕስ" : "Task title"}<input required minLength={2} maxLength={220} value={title} onChange={event=>setTitle(event.target.value)} className={field}/></label>
      <label className={label}>{am ? "ቀነ ገደብ" : "Due date"}<input type="date" value={dueDate} onChange={event=>setDueDate(event.target.value)} className={field}/></label>
      <label className={label}>{am ? "ቅድሚያ" : "Priority"}<select value={priority} onChange={event=>setPriority(event.target.value)} className={field}><option value="LOW">{am ? "ዝቅተኛ" : "Low"}</option><option value="NORMAL">{am ? "መደበኛ" : "Normal"}</option><option value="HIGH">{am ? "ከፍተኛ" : "High"}</option></select></label>
      <label className={`${label} sm:col-span-2`}>{am ? "መግለጫ" : "Description"}<textarea rows={3} maxLength={4000} value={description} onChange={event=>setDescription(event.target.value)} className={field}/></label>
      <div className="sm:col-span-2 flex justify-end"><button disabled={saving || title.trim().length < 2} className="min-h-10 rounded-lg bg-[#176b4d] px-4 text-xs font-semibold text-white disabled:opacity-50">{saving ? (am ? "በመቀመጥ ላይ…" : "Saving…") : (am ? "ተግባር ፍጠር" : "Create task")}</button></div>
    </form>
  </section>;
}
