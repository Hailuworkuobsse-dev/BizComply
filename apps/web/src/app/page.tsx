import Link from "next/link";
import { ArrowRight, BadgeCheck, BookOpenCheck, CalendarClock, FileCheck2, Languages, ShieldCheck, Sparkles } from "lucide-react";
import { Brand } from "@/components/brand";
import { LanguageSwitch } from "@/components/language-switch";

const features = [
  { icon: BookOpenCheck, title: "Know what applies", body: "Understand business obligations with clear explanations and traceable regulatory sources." },
  { icon: CalendarClock, title: "Stay ahead of deadlines", body: "Organize recurring responsibilities, tasks, and important dates in one workspace." },
  { icon: FileCheck2, title: "Keep evidence organized", body: "Connect documents and supporting evidence to the work they relate to." },
  { icon: Sparkles, title: "Ask in your language", body: "Get guided explanations in English or Amharic, with source references when available." },
];

export default function HomePage() {
  return (
    <main className="shell overflow-hidden bg-white">
      <header className="container flex h-[78px] items-center justify-between">
        <Brand />
        <nav className="hidden items-center gap-8 text-sm font-medium text-[#53645b] md:flex" aria-label="Main navigation">
          <a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#trust">Trust & sources</a>
        </nav>
        <div className="flex items-center gap-2"><LanguageSwitch /><Link href="/login" className="btn btn-primary">Sign in <ArrowRight size={15}/></Link></div>
      </header>

      <section className="relative border-y border-[#e8eee9] bg-[#f5f9f6]">
        <div className="container grid min-h-[600px] items-center gap-14 py-20 lg:grid-cols-[1.08fr_.92fr]">
          <div className="max-w-[620px]">
            <div className="eyebrow mb-5 inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#1b8a64]"/> Business compliance, made clearer</div>
            <h1 className="text-[clamp(42px,6vw,68px)] font-semibold leading-[1.06] tracking-[-.065em] text-[#17231f]">Run your business.<br/><span className="text-[#167354]">Know what comes next.</span></h1>
            <p className="mt-7 max-w-[540px] text-lg leading-8 text-[#627168]">BizComply helps Ethiopian businesses understand regulatory responsibilities, organize evidence, and keep important work moving.</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link href="/login" className="btn btn-primary">Explore your workspace <ArrowRight size={16}/></Link><a href="#features" className="btn btn-secondary">See how it works</a></div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-[#66766d]"><span className="inline-flex items-center gap-2"><ShieldCheck size={15}/> Source-aware guidance</span><span className="inline-flex items-center gap-2"><Languages size={15}/> English + Amharic</span><span className="inline-flex items-center gap-2"><BadgeCheck size={15}/> Clear review status</span></div>
          </div>
          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -inset-8 rounded-[40px] bg-[#dceee3] blur-3xl"/>
            <div className="card relative overflow-hidden p-5 shadow-[0_24px_80px_-42px_rgba(24,66,47,.35)]">
              <div className="flex items-center justify-between border-b border-[#edf1ee] pb-4"><div><div className="text-xs font-semibold text-[#78867e]">WORKSPACE OVERVIEW</div><div className="mt-1 font-semibold">Business compliance</div></div><span className="rounded-full bg-[#edf6f0] px-3 py-1 text-xs font-semibold text-[#176b4d]">Illustrative preview</span></div>
              <div className="mt-5 grid grid-cols-2 gap-3"><div className="rounded-xl bg-[#f6f8f6] p-4"><div className="text-xs text-[#6e7b73]">Obligations</div><div className="mt-2 text-3xl font-semibold">—</div><div className="mt-1 text-xs text-[#78867e]">Live data not connected</div></div><div className="rounded-xl bg-[#f6f8f6] p-4"><div className="text-xs text-[#6e7b73]">Upcoming tasks</div><div className="mt-2 text-3xl font-semibold">—</div><div className="mt-1 text-xs text-[#78867e]">Connect your workspace</div></div></div>
              <div className="mt-4 rounded-xl border border-[#e8eee9] p-4"><div className="flex items-center justify-between"><span className="text-sm font-semibold">Your next steps</span><span className="text-xs text-[#77847d]">No sample records</span></div><div className="mt-4 space-y-3"><div className="h-2 w-[82%] rounded-full bg-[#edf1ee]"/><div className="h-2 w-[62%] rounded-full bg-[#edf1ee]"/><div className="h-2 w-[72%] rounded-full bg-[#edf1ee]"/></div></div>
              <div className="mt-4 rounded-xl bg-[#edf6f0] p-4 text-sm leading-6 text-[#286348]">Your workspace will show business-specific requirements only after verified profile information and regulatory data are available.</div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="container py-24">
        <div className="max-w-[600px]"><div className="eyebrow">One connected workspace</div><h2 className="mt-3 text-4xl font-semibold tracking-[-.05em]">Less uncertainty.<br/>More organized action.</h2><p className="mt-5 leading-7 text-[#68766e]">Move from scattered notes and missed follow-ups to a clearer view of responsibilities, evidence, and progress.</p></div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{features.map(({icon:Icon,title,body})=><article key={title} className="rounded-2xl border border-[#e6ece7] p-6"><div className="grid h-11 w-11 place-items-center rounded-xl bg-[#edf6f0] text-[#176b4d]"><Icon size={21}/></div><h3 className="mt-5 text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-[#6b786f]">{body}</p></article>)}</div>
      </section>

      <section id="how-it-works" className="bg-[#f5f8f5] py-20"><div className="container"><div className="eyebrow">A practical workflow</div><h2 className="mt-3 max-w-[560px] text-4xl font-semibold tracking-[-.05em]">From business facts to accountable next steps.</h2><div className="mt-12 grid gap-8 md:grid-cols-3">{[["01","Set up your business","Record your business activities, location, and relevant facts."],["02","Review what applies","See obligations with reasons, authority, source, and uncertainty clearly shown."],["03","Track the work","Assign tasks, organize evidence, and follow progress over time."]].map(([n,t,d])=><div key={n} className="border-t-2 border-[#1a7657] pt-5"><div className="text-sm font-bold text-[#1a7657]">{n}</div><h3 className="mt-3 text-xl font-semibold">{t}</h3><p className="mt-3 text-sm leading-6 text-[#69776f]">{d}</p></div>)}</div></div></section>

      <section id="trust" className="container py-20"><div className="grid gap-8 rounded-3xl bg-[#123f31] p-8 text-white md:grid-cols-[1fr_auto] md:items-center md:p-12"><div><div className="text-xs font-bold uppercase tracking-[.15em] text-[#9dd4b9]">Trust is part of the product</div><h2 className="mt-3 max-w-[650px] text-3xl font-semibold tracking-[-.04em]">Guidance should show its source—and its limits.</h2><p className="mt-4 max-w-[650px] text-sm leading-7 text-[#d1e2d8]">BizComply is designed to distinguish verified information from assumptions and items requiring confirmation. It does not guarantee government approval, tax clearance, or regulatory outcomes.</p></div><Link href="/login" className="btn bg-white text-[#123f31]">Sign in <ArrowRight size={15}/></Link></div></section>
      <footer className="border-t border-[#e8eee9] py-8"><div className="container flex flex-col justify-between gap-4 text-xs text-[#738078] sm:flex-row"><Brand/><span>© {new Date().getFullYear()} BizComply. An HWO product concept.</span><span>Not a government agency or legal adviser.</span></div></footer>
    </main>
  );
}