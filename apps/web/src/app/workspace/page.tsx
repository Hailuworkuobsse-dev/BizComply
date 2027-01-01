import Link from "next/link";
import { ArrowRight, Building2, CalendarClock, ClipboardCheck, FileText, ListTodo, ShieldCheck, ScrollText, ReceiptText } from "lucide-react";

const modules = [
  { href: "/workspace/businesses", title: "Business profile", description: "Set up business identity, activities, locations and ownership.", icon: Building2 },
  { href: "/workspace/lifecycle", title: "Registration & licences", description: "Track business registration, licences, permits and renewal cases.", icon: ScrollText },
  { href: "/workspace/obligations", title: "Obligations", description: "Review requirements, authorities, sources and effective dates.", icon: ClipboardCheck },
  { href: "/workspace/tasks", title: "Tasks and follow-up", description: "Organize work, owners, due dates and supporting evidence.", icon: ListTodo },
  { href: "/workspace/documents", title: "Documents", description: "Keep business records and supporting documents organized.", icon: FileText },
  { href: "/workspace/calendar", title: "Calendar", description: "See important dates after verified obligations are available.", icon: CalendarClock },
  { href: "/workspace/tax", title: "Tax compliance", description: "Manage tax records when restricted tax APIs become available.", icon: ReceiptText },
];

export default function WorkspacePage() {
  return <div className="space-y-8">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><div className="eyebrow">Workspace overview</div><h1 className="mt-2 text-3xl font-semibold tracking-[-.045em] sm:text-[34px]">Your business, more organized.</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-[#68766e]">Start with your business profile. BizComply can only identify relevant responsibilities after the underlying business facts and regulatory sources are verified.</p></div><span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#dce9df] bg-white px-3 py-2 text-xs font-semibold text-[#38654b]"><ShieldCheck size={15}/> Workspace shell</span></div>
    <section className="rounded-2xl border border-[#e4eae5] bg-white p-5 sm:p-6"><div className="flex items-start gap-3"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#edf6f0] text-[#176b4d]"><Building2 size={19}/></div><div><h2 className="font-semibold">First step: establish your business profile</h2><p className="mt-1 text-sm leading-6 text-[#6c7971]">Business onboarding is the next feature stage. Until it is implemented and connected to the API, this workspace does not contain business records, deadlines, compliance scores or generated legal conclusions.</p></div></div></section>
    <div><div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-semibold">Workspace modules</h2><span className="text-xs text-[#87938b]">Feature availability varies</span></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{modules.map(({href,title,description,icon:Icon})=><Link key={href} href={href} className="group rounded-xl border border-[#e3eae4] bg-white p-5 transition hover:border-[#b9d4c3] hover:shadow-sm"><div className="flex items-center justify-between"><div className="grid h-10 w-10 place-items-center rounded-xl bg-[#edf6f0] text-[#176b4d]"><Icon size={19}/></div><ArrowRight size={17} className="text-[#9aa69e] transition group-hover:translate-x-1 group-hover:text-[#176b4d]"/></div><h3 className="mt-5 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#6e7b73]">{description}</p><div className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#9a7540]">Not yet connected</div></Link>)}</div></div>
  </div>;
}
