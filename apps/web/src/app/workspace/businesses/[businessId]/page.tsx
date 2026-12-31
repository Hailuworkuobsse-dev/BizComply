import Link from "next/link";
import { ArrowLeft, Building2, CircleAlert } from "lucide-react";
import { ApiError, apiRequest } from "@/lib/api/client";
import { BusinessProfileEditor } from "./business-profile-editor";
import { LocationsPanel } from "./locations-panel";

type Business = {
  id: string;
  legalName: string;
  tradeName?: string | null;
  legalForm?: string | null;
  status?: string | null;
  registrationDate?: string | null;
  establishmentDate?: string | null;
  jurisdiction?: {
    countryCode?: string;
    regionCode?: string | null;
    city?: string | null;
    subCity?: string | null;
    woreda?: string | null;
  } | null;
};

type PageProps = { params: Promise<{ businessId: string }> };

const legalFormLabels: Record<string, string> = {
  SOLE_PROPRIETORSHIP: "Sole proprietorship",
  PRIVATE_LIMITED_COMPANY: "Private limited company",
  SHARE_COMPANY: "Share company",
  PARTNERSHIP: "Partnership",
  COOPERATIVE: "Cooperative",
  PUBLIC_ENTERPRISE: "Public enterprise",
  OTHER: "Other",
  UNKNOWN: "Not specified",
};

export default async function BusinessDetailPage({ params }: PageProps) {
  const { businessId } = await params;
  let business: Business | null = null;
  let error = "";
  try {
    business = await apiRequest<Business>(`/businesses/${encodeURIComponent(businessId)}`);
  } catch (cause) {
    error = cause instanceof ApiError ? cause.message : "The business profile could not be loaded.";
  }

  return <div className="mx-auto max-w-5xl space-y-6">
    <Link href="/workspace/businesses" className="inline-flex items-center gap-2 text-sm font-medium text-[#627168] hover:text-[#176b4d]"><ArrowLeft size={16}/> Back to businesses</Link>
    {error && <div role="alert" className="flex items-start gap-3 rounded-xl border border-[#f0dfbd] bg-[#fff9ed] p-4 text-sm text-[#80551c]"><CircleAlert size={18} className="mt-0.5 shrink-0"/>{error}</div>}
    {business && <>
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div><div className="eyebrow">Business profile</div><h1 className="mt-2 text-3xl font-semibold tracking-tight">{business.legalName}</h1>{business.tradeName && <p className="mt-1 text-sm text-[#758178]">{business.tradeName}</p>}<p className="mt-3 text-xs text-[#87938b]">Profile information is not proof of government registration, licensing or approval.</p></div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#f1f5f2] px-3 py-1.5 text-xs font-semibold text-[#607067]"><Building2 size={14}/>{business.status || "Status not provided"}</span>
      </header>
      <section className="grid gap-4 sm:grid-cols-3">
        <article className="rounded-xl border border-[#e3eae4] bg-white p-5"><p className="text-xs text-[#87938b]">Legal form</p><p className="mt-2 text-sm font-semibold">{legalFormLabels[business.legalForm ?? "UNKNOWN"] ?? "Not specified"}</p></article>
        <article className="rounded-xl border border-[#e3eae4] bg-white p-5"><p className="text-xs text-[#87938b]">Establishment / registration date</p><p className="mt-2 text-sm font-semibold">{business.registrationDate ?? business.establishmentDate ?? "Not provided"}</p></article>
        <article className="rounded-xl border border-[#e3eae4] bg-white p-5"><p className="text-xs text-[#87938b]">Registered location</p><p className="mt-2 text-sm font-semibold">{[business.jurisdiction?.city, business.jurisdiction?.subCity, business.jurisdiction?.woreda].filter(Boolean).join(", ") || "Not provided"}</p></article>
      </section>
      <BusinessProfileEditor business={{ id: business.id, legalName: business.legalName, tradeName: business.tradeName ?? "", legalForm: business.legalForm ?? "UNKNOWN", registrationDate: business.registrationDate ?? business.establishmentDate ?? "" }}/>
      <LocationsPanel businessId={business.id}/><section className="rounded-xl border border-dashed border-[#dce5de] bg-white p-5"><h2 className="text-sm font-semibold">Activities, identifiers and licences</h2><p className="mt-2 text-sm leading-6 text-[#77847b]">Activity records require a controlled classification catalogue. Identifiers and licences require dedicated restricted-data and evidence workflows. They are not yet editable here; no activity code, tax identifier or licence status is inferred.</p></section>
    </>}
  </div>;
}
