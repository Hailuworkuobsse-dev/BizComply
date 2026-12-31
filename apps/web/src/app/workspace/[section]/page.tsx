import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Construction, ShieldCheck } from "lucide-react";

const sections: Record<string, { title: string; description: string; next: string }> = {
  businesses: { title: "Businesses", description: "Business profile creation, activities, locations and ownership records will be implemented in the business onboarding stage.", next: "Business onboarding" },
  obligations: { title: "Obligations", description: "Obligations will be displayed only when returned by the backend with traceable regulatory sources, effective dates and review status.", next: "Regulatory obligation integration" },
  tasks: { title: "Tasks", description: "Task assignment, due dates, status changes and evidence links require the task API and permission checks.", next: "Task management" },
  documents: { title: "Documents", description: "Secure document upload, access control, metadata and verification states require the document service.", next: "Document management" },
  calendar: { title: "Calendar", description: "Calendar entries will be derived from verified obligations and tasks. No sample deadlines are shown.", next: "Calendar and reminders" },
  assistant: { title: "BizComply assistant", description: "Bilingual regulatory guidance will be enabled only after approved knowledge sources, citations and retrieval controls are connected.", next: "Source-grounded assistant" },
  team: { title: "Team", description: "Membership, invitations and role management require the tenant membership API and server-side authorization.", next: "Team and access management" },
  settings: { title: "Settings", description: "Profile, language, notification and workspace preferences will be connected to the user and tenant APIs.", next: "Account and workspace settings" },
};

export default async function WorkspaceSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const item = sections[section];
  if (!item) notFound();
  return <div className="mx-auto max-w-3xl"><Link href="/workspace" className="inline-flex items-center gap-2 text-sm font-medium text-[#607067] hover:text-[#176b4d]"><ArrowLeft size={15}/> Back to overview</Link><div className="mt-8 rounded-2xl border border-[#e2e9e3] bg-white p-7 sm:p-9"><div className="grid h-12 w-12 place-items-center rounded-xl bg-[#fff5e6] text-[#946020]"><Construction size={22}/></div><div className="eyebrow mt-7">Planned workspace module</div><h1 className="mt-2 text-3xl font-semibold tracking-tight">{item.title}</h1><p className="mt-4 text-sm leading-7 text-[#68766e]">{item.description}</p><div className="mt-7 rounded-xl bg-[#f4f8f5] p-4"><div className="flex items-center gap-2 text-xs font-semibold text-[#38654b]"><ShieldCheck size={15}/> Implementation boundary</div><p className="mt-2 text-xs leading-6 text-[#748078]">This page is a navigation placeholder, not a working business operation. It does not create, modify or infer regulatory or business data.</p></div><p className="mt-5 text-xs text-[#8b968f]">Next planned work: {item.next}</p></div></div>;
}
