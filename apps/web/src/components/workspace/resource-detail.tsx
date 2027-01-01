import Link from "next/link";
import { ArrowLeft, AlertCircle, ExternalLink, FileText } from "lucide-react";
import { ApiError, apiRequest } from "@/lib/api/client";

type Value = string | number | boolean | null;
type Resource = Record<string, unknown>;

function asResource(value: unknown): Resource | null {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Resource : null;
}
function label(key: string) {
  return key.replace(/([A-Z])/g, " $1").replace(/^./, value => value.toUpperCase()).replaceAll("_", " ");
}
function scalar(value: unknown): string | undefined {
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") return String(value);
  return undefined;
}
function safeUrl(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  try { const url = new URL(value); return url.protocol === "https:" ? url.toString() : undefined; } catch { return undefined; }
}

export async function ResourceDetail({ title, endpoint, backHref, description }: { title: string; endpoint: string; backHref: string; description: string }) {
  let resource: Resource | null = null;
  let error = "";
  try { resource = asResource(await apiRequest<unknown>(endpoint)); }
  catch (cause) { error = cause instanceof ApiError ? cause.message : "The record could not be loaded."; }

  const excluded = new Set(["id", "sourceLinks", "citations", "metadata", "createdAt", "updatedAt"]);
  const fields = resource ? Object.entries(resource).filter(([key, value]) => !excluded.has(key) && scalar(value) !== undefined) : [];
  const citations = Array.isArray(resource?.citations) ? resource.citations : Array.isArray(resource?.sourceLinks) ? resource.sourceLinks : [];

  return <div className="mx-auto max-w-4xl space-y-6">
    <Link href={backHref} className="inline-flex items-center gap-2 text-sm font-medium text-[#627168] hover:text-[#176b4d]"><ArrowLeft size={16}/> Back</Link>
    <header><div className="eyebrow">Record details</div><h1 className="mt-2 text-3xl font-semibold tracking-tight">{title}</h1><p className="mt-2 text-sm leading-6 text-[#6c7971]">{description}</p></header>
    {error && <div role="alert" className="flex items-start gap-2 rounded-xl border border-[#f0dfbd] bg-[#fff9ed] p-4 text-sm text-[#80551c]"><AlertCircle size={17}/>{error}</div>}
    {resource && <><section className="rounded-2xl border border-[#e2e9e3] bg-white p-5 sm:p-6"><h2 className="font-semibold">Record information</h2>{fields.length ? <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">{fields.map(([key, value])=><div key={key}><dt className="text-[11px] font-semibold uppercase tracking-wide text-[#849087]">{label(key)}</dt><dd className="mt-1 break-words text-sm text-[#29372f]">{scalar(value)}</dd></div>)}</dl> : <p className="mt-3 text-sm text-[#829087]">No scalar details were returned.</p>}</section>
      <section className="rounded-2xl border border-[#e2e9e3] bg-white p-5 sm:p-6"><h2 className="flex items-center gap-2 font-semibold"><FileText size={17}/> Sources and citations</h2>{citations.length ? <ul className="mt-4 space-y-3">{citations.map((raw, index) => { const citation = asResource(raw); if (!citation) return null; const url = safeUrl(citation.sourceUrl); const text = scalar(citation.citationLabel) ?? scalar(citation.documentTitle) ?? "Source reference"; return <li key={scalar(citation.id) ?? String(index)} className="rounded-lg border border-[#e7ece8] p-3"><p className="text-sm font-medium">{text}</p>{scalar(citation.authorityName) && <p className="mt-1 text-xs text-[#758178]">{scalar(citation.authorityName)}</p>}{url && <a href={url} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#176b4d] hover:underline">Open source <ExternalLink size={12}/></a>}</li>; })}</ul> : <p className="mt-3 text-sm text-[#829087]">No source citations were supplied by the API. This record must not be treated as a verified legal conclusion.</p>}</section>
    </>}
  </div>;
}
