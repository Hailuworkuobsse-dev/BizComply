import Link from "next/link";
import { ArrowUpRight, Building2, CircleAlert } from "lucide-react";
import { ApiError, apiRequest } from "@/lib/api/client";
import { BusinessOnboardingForm } from "./business-onboarding-form";

type Membership = { tenantId: string; tenantName: string; role: string; status: string };
type Session = { memberships?: Membership[] };
type Business = { id: string; legalName: string; tradeName?: string | null; legalForm?: string; status?: string; registrationNumber?: string | null };

function readBusinesses(value: unknown): Business[] {
  if (Array.isArray(value)) return value as Business[];
  if (value && typeof value === "object") {
    const record = value as { items?: unknown; businesses?: unknown };
    if (Array.isArray(record.items)) return record.items as Business[];
    if (Array.isArray(record.businesses)) return record.businesses as Business[];
  }
  return [];
}

export default async function BusinessesPage() {
  let session: Session | undefined;
  let businesses: Business[] = [];
  let tenant: Membership | undefined;
  let loadError = "";
  try {
    session = await apiRequest<Session>("/auth/me");
    tenant = session.memberships?.find(item => item.status === "ACTIVE");
    if (tenant) businesses = readBusinesses(await apiRequest<unknown>(`/tenants/${encodeURIComponent(tenant.tenantId)}/businesses`));
  } catch (error) {
    loadError = error instanceof ApiError ? error.message : "The business directory could not be loaded.";
  }

  return <div className="mx-auto max-w-5xl space-y-7">
    <div><div className="eyebrow">Business management</div><h1 className="mt-2 text-3xl font-semibold tracking-tight">Businesses</h1><p className="mt-2 text-sm leading-6 text-[#6c7971]">Create and maintain business profiles. Regulatory obligations will be assessed only after profile facts and applicable rules are available.</p></div>
    {loadError && <div role="alert" className="flex items-start gap-3 rounded-xl border border-[#f0dfbd] bg-[#fff9ed] p-4 text-sm text-[#80551c]"><CircleAlert size={18} className="mt-0.5 shrink-0"/>{loadError}</div>}
    {!tenant && !loadError && <div className="rounded-xl border border-[#e4eae5] bg-white p-5 text-sm text-[#68766e]">An active organization workspace is required before creating a business profile. Create or join a workspace first.</div>}
    {tenant && <section><div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#728078]"><Building2 size={15}/>{tenant.tenantName}</div><BusinessOnboardingForm tenantId={tenant.tenantId}/></section>}
    {tenant && <section><div className="mb-3 flex items-center justify-between"><h2 className="text-lg font-semibold">Existing business profiles</h2><span className="text-xs text-[#87938b]">{businesses.length} shown</span></div>{businesses.length ? <div className="grid gap-3 sm:grid-cols-2">{businesses.map(business=><article key={business.id} className="rounded-xl border border-[#e3eae4] bg-white p-5"><div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold">{business.legalName}</h3>{business.tradeName && <p className="mt-1 text-xs text-[#728078]">{business.tradeName}</p>}</div><span className="rounded-full bg-[#f1f5f2] px-2.5 py-1 text-[10px] font-semibold text-[#607067]">{business.status || "Status not provided"}</span></div><p className="mt-3 text-xs text-[#829087]">{(business.legalForm || "Legal form not provided").replaceAll("_"," ")}</p><Link href={`/workspace/businesses/${encodeURIComponent(business.id)}`} className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#176b4d] hover:underline">View profile <ArrowUpRight size={14}/></Link></article>)}</div> : <div className="rounded-xl border border-dashed border-[#dce5de] bg-white p-6 text-sm text-[#78857d]">No business profiles were returned for this workspace. Add the first profile above.</div>}</section>}
  </div>;
}
