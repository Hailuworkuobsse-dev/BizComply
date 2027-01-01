import Link from "next/link";
import { AlertCircle, Building2, CircleHelp, FileClock, ShieldAlert } from "lucide-react";
import { ApiError, apiRequest } from "@/lib/api/client";

type Business = { id: string; legalName: string; tradeName?: string | null };
type Session = { memberships?: Array<{ tenantId: string; tenantName: string; status: string }> };
type Section = { title: string; endpoint: (businessId: string) => string; description: string; detailPath?: (recordId: string) => string };
type RecordValue = Record<string, unknown>;

function recordsOf(value: unknown): RecordValue[] {
  if (Array.isArray(value)) return value.filter((item): item is RecordValue => Boolean(item) && typeof item === "object" && !Array.isArray(item));
  if (value && typeof value === "object") {
    const object = value as RecordValue;
    for (const key of ["items", "licenses", "obligations", "tasks", "documents", "events", "cases", "results", "identifiers"]) {
      const candidate = object[key];
      if (Array.isArray(candidate)) return candidate.filter((item): item is RecordValue => Boolean(item) && typeof item === "object" && !Array.isArray(item));
    }
  }
  return [];
}

function stringField(record: RecordValue, keys: string[]): string | undefined {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value;
    if (typeof value === "number") return String(value);
  }
  return undefined;
}

function displayDate(value?: string) {
  if (!value) return "Date not provided";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "Africa/Addis_Ababa" }).format(date);
}

export async function ModuleWorkspace({ title, description, businessId, sections, unavailableNote }: { title: string; description: string; businessId?: string; sections: Section[]; unavailableNote?: string }) {
  let businesses: Business[] = [];
  let initialError = "";
  try {
    const session = await apiRequest<Session>("/auth/me");
    const membership = session.memberships?.find(item => item.status === "ACTIVE");
    if (membership) {
      const response = await apiRequest<unknown>(`/tenants/${encodeURIComponent(membership.tenantId)}/businesses`);
      businesses = recordsOf(response).map(item => ({
        id: stringField(item, ["id"]) ?? "",
        legalName: stringField(item, ["legalName", "name"]) ?? "Unnamed business",
        tradeName: stringField(item, ["tradeName"]),
      })).filter(item => item.id);
    }
  } catch (error) {
    initialError = error instanceof ApiError ? error.message : "The business list could not be loaded.";
  }

  const selected = businessId && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(businessId)
    ? businesses.find(item => item.id === businessId)
    : undefined;
  const business = selected ?? (businessId ? undefined : businesses[0]);
  const sectionResults = business ? await Promise.all(sections.map(async section => {
    try {
      const data = await apiRequest<unknown>(section.endpoint(business.id));
      return { section, records: recordsOf(data), error: "", available: true };
    } catch (error) {
      const apiError = error instanceof ApiError ? error : undefined;
      return { section, records: [] as RecordValue[], error: apiError?.message ?? "This information could not be loaded.", available: false, status: apiError?.status };
    }
  })) : [];

  return <div className="mx-auto max-w-6xl space-y-7">
    <header><div className="eyebrow">Business compliance workspace</div><h1 className="mt-2 text-3xl font-semibold tracking-tight">{title}</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-[#6c7971]">{description}</p></header>
    {initialError && <div role="alert" className="flex gap-2 rounded-xl border border-[#f0dfbd] bg-[#fff9ed] p-4 text-sm text-[#80551c]"><AlertCircle size={17}/>{initialError}</div>}
    {businesses.length > 0 && <section className="rounded-xl border border-[#e2e9e3] bg-white p-4">
      <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#647269]"><Building2 size={15}/> Select a business</div>
      <div className="flex flex-wrap gap-2">{businesses.map(item => <Link key={item.id} href={`?businessId=${encodeURIComponent(item.id)}`} aria-current={business?.id === item.id ? "page" : undefined} className={`rounded-lg border px-3 py-2 text-xs font-semibold ${business?.id === item.id ? "border-[#176b4d] bg-[#edf6f0] text-[#176b4d]" : "border-[#dce5de] text-[#647269] hover:bg-[#f5f8f5]"}`}>{item.tradeName || item.legalName}</Link>)}</div>
    </section>}
    {!initialError && businesses.length === 0 && <div className="rounded-xl border border-dashed border-[#dce5de] bg-white p-6 text-sm text-[#78857d]">Create a business profile before managing its compliance records. <Link href="/workspace/businesses" className="font-semibold text-[#176b4d] underline">Open business profiles</Link>.</div>}
    {business && <div className="flex items-center gap-2 rounded-lg bg-[#f0f5f1] px-3 py-2 text-xs text-[#50675a]"><Building2 size={14}/><span className="font-semibold">{business.legalName}</span>{business.tradeName && <span>· {business.tradeName}</span>}</div>}
    {business && sectionResults.map(({ section, records, error, available, status }) => <section key={section.title} className="rounded-2xl border border-[#e2e9e3] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-lg font-semibold">{section.title}</h2><p className="mt-1 text-xs leading-5 text-[#829087]">{section.description}</p></div><span className="rounded-full bg-[#f1f5f2] px-3 py-1 text-[11px] font-semibold text-[#607067]">{available ? `${records.length} records` : "API unavailable"}</span></div>
      {!available ? <div role="status" className="mt-4 flex items-start gap-3 rounded-xl border border-[#eee4d1] bg-[#fffaf1] p-4 text-sm text-[#805d2d]"><CircleHelp size={17} className="mt-0.5 shrink-0"/><div><p className="font-semibold">{status === 404 ? "Backend endpoint not implemented or not deployed" : "Records could not be loaded"}</p><p className="mt-1 text-xs leading-5">{error}</p></div></div> : records.length === 0 ? <div className="mt-4 rounded-xl border border-dashed border-[#dce5de] p-5 text-sm text-[#829087]">The API returned no records for this business.</div> : <div className="mt-4 grid gap-3 md:grid-cols-2">{records.map((record, index) => {
        const id = stringField(record, ["id"]) ?? String(index);
        const name = stringField(record, ["title", "name", "licenseName", "obligationTitle", "fileName", "subject", "identifierType", "taxTypeCode"]) ?? "Record";
        const statusText = stringField(record, ["status", "verificationStatus", "processingStatus"]);
        const detail = stringField(record, ["description", "reason", "authorityName", "issuingAuthority", "type", "maskedValue", "periodLabel", "amount", "currency"]);
        const due = stringField(record, ["dueDate", "expiryDate", "validUntil", "createdAt", "paymentDate", "periodEnd"]);
        return <article key={id} className="rounded-xl border border-[#e6ece7] p-4"><div className="flex items-start justify-between gap-3"><h3 className="text-sm font-semibold">{name}</h3>{statusText && <span className="shrink-0 rounded-full bg-[#f1f5f2] px-2 py-1 text-[10px] font-semibold text-[#607067]">{statusText.replaceAll("_", " ")}</span>}</div>{detail && <p className="mt-2 text-xs leading-5 text-[#758178]">{detail}</p>}{due && <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#7b887f]"><FileClock size={13}/>{displayDate(due)}</p>}{section.detailPath && <Link href={section.detailPath(id)} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#176b4d] hover:underline">View details <span aria-hidden="true">→</span></Link>}</article>;
      })}</div>}
    </section>)}
    {unavailableNote && <div className="flex items-start gap-3 rounded-xl border border-[#e4e9e5] bg-[#f8faf8] p-4 text-xs leading-5 text-[#6d7a71]"><ShieldAlert size={17} className="mt-0.5 shrink-0"/>{unavailableNote}</div>}
  </div>;
}
