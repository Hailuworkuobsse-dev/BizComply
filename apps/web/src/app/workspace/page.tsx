import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, CalendarDays, CircleAlert, FileText, ListChecks, RefreshCw } from "lucide-react";
import { apiRequest, ApiError } from "@/lib/api/client";

type SessionSummary = { user?: { name?: string; email?: string } };

export default async function WorkspacePage() {
  let status: "connected" | "unavailable" = "unavailable";
  let message = "The backend API is not deployed or configured yet. Workspace data is intentionally not fabricated.";
  let userName = "your workspace";
  try {
    const session = await apiRequest<SessionSummary>("/auth/me");
    status = "connected";
    userName = session.user?.name ?? session.user?.email ?? userName;
    message = "Authentication endpoint responded. Business data modules are not yet connected.";
  } catch (error) {
    message = error instanceof ApiError ? error.message : message;
  }
  return <main className="min-h-screen bg-[#f6f8f6]">
    <header className="border-b border-[#e4eae5] bg-white"><div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4"><Link href="/" className="text-lg font-bold tracking-tight">BizComply<span className="text-[#16815b]">.</span></Link><Link href="/" className="text-sm text-[#65736b]">Back to website</Link></div></header>
    <div className="mx-auto max-w-6xl px-5 py-12"><div className="eyebrow">Workspace</div><h1 className="mt-2 text-3xl font-semibold tracking-tight">Good to see you, {userName}.</h1><p className="mt-2 text-sm text-[#68766e]">Your business responsibilities will appear here once the API and your business profile are connected.</p>
      <section className="mt-8 rounded-2xl border border-[#e4eae5] bg-white p-6"><div className="flex items-start gap-4"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#fff4e5] text-[#a65d12]"><CircleAlert size={21}/></div><div><div className="font-semibold">Backend connection status: {status === "connected" ? "API reachable" : "Not connected"}</div><p className="mt-1 text-sm leading-6 text-[#68766e]">{message}</p><p className="mt-3 text-xs text-[#89948d]">This page does not show demo obligations, deadlines, compliance scores, or business records.</p></div></div></section>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[{icon:BriefcaseBusiness,title:"Businesses",desc:"Profiles and activities"},{icon:ListChecks,title:"Obligations",desc:"Requirements and status"},{icon:CalendarDays,title:"Calendar",desc:"Deadlines and reminders"},{icon:FileText,title:"Documents",desc:"Evidence and records"}].map(({icon:Icon,title,desc})=><article key={title} className="rounded-xl border border-[#e4eae5] bg-white p-5"><Icon size={20} className="text-[#187452]"/><h2 className="mt-4 font-semibold">{title}</h2><p className="mt-1 text-xs text-[#748078]">{desc}</p><span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#9a6a2e]">Awaiting API <ArrowRight size={13}/></span></article>)}</div>
      <div className="mt-8 rounded-xl bg-[#eaf3ed] p-5 text-sm leading-6 text-[#355c48]"><RefreshCw size={16} className="mr-2 inline"/>Implementation note: connect these screens to verified backend endpoints before enabling business operations.</div>
    </div>
  </main>;
}