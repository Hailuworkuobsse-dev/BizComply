"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Activity, Bell, Building2, CalendarDays, ChevronDown, CircleHelp, ClipboardCheck, FileText, LayoutDashboard, Menu, MessageCircle, Settings, ShieldCheck, Users, X, ScrollText, ReceiptText } from "lucide-react";
import { Brand } from "@/components/brand";
import { LanguageSwitch } from "@/components/language-switch";

const navigation = [
  { href: "/workspace", label: "Overview", icon: LayoutDashboard },
  { href: "/workspace/businesses", label: "Businesses", icon: Building2 },
  { href: "/workspace/lifecycle", label: "Registration & licences", icon: ScrollText },
  { href: "/workspace/obligations", label: "Obligations", icon: ClipboardCheck },
  { href: "/workspace/tasks", label: "Tasks", icon: Activity },
  { href: "/workspace/documents", label: "Documents", icon: FileText },
  { href: "/workspace/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/workspace/tax", label: "Tax compliance", icon: ReceiptText },
  { href: "/workspace/assistant", label: "Assistant", icon: MessageCircle },
];
const secondary = [
  { href: "/workspace/team", label: "Team", icon: Users },
  { href: "/workspace/settings", label: "Settings", icon: Settings },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return <nav aria-label="Workspace navigation" className="space-y-1">
    {navigation.map(({ href, label, icon: Icon }) => {
      const active = href === "/workspace" ? pathname === href : pathname.startsWith(href);
      return <Link key={href} href={href} onClick={onNavigate} aria-current={active ? "page" : undefined} className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors ${active ? "bg-[#eaf4ee] text-[#145d43]" : "text-[#647269] hover:bg-[#f3f6f3] hover:text-[#17231f]"}`}>
        <Icon size={18} strokeWidth={1.8}/><span>{label}</span>
      </Link>;
    })}
    <div className="px-3 pb-1 pt-6 text-[10px] font-bold uppercase tracking-[.14em] text-[#9aa59e]">Workspace</div>
    {secondary.map(({ href, label, icon: Icon }) => <Link key={href} href={href} onClick={onNavigate} aria-current={pathname.startsWith(href) ? "page" : undefined} className={`flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium ${pathname.startsWith(href) ? "bg-[#eaf4ee] text-[#145d43]" : "text-[#647269] hover:bg-[#f3f6f3]"}`}><Icon size={18} strokeWidth={1.8}/>{label}</Link>)}
  </nav>;
}

export function WorkspaceShell({ children, user, tenantName, authUnavailable }: { children: React.ReactNode; user?: { fullName?: string; email?: string }; tenantName?: string; authUnavailable?: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const displayName = user?.fullName || user?.email || "Account";
  return <div className="min-h-screen bg-[#f6f8f6] text-[#17231f]">
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[252px] flex-col border-r border-[#e4eae5] bg-white px-4 py-5 lg:flex">
      <div className="px-2 pb-8"><Brand/></div>
      <NavLinks/>
      <div className="mt-auto rounded-xl bg-[#f4f8f5] p-3"><div className="flex items-center gap-2 text-xs font-semibold text-[#315e47]"><ShieldCheck size={15}/> Trust and sources</div><p className="mt-2 text-[11px] leading-5 text-[#728078]">Regulatory information should be reviewed against its official source and effective date.</p></div>
    </aside>
    {mobileOpen && <div className="fixed inset-0 z-40 bg-[#14231c]/35 lg:hidden" onClick={() => setMobileOpen(false)}><aside className="h-full w-[280px] bg-white px-4 py-5 shadow-xl" onClick={e => e.stopPropagation()}><div className="mb-8 flex items-center justify-between px-2"><Brand/><button type="button" onClick={() => setMobileOpen(false)} aria-label="Close navigation" className="rounded-lg p-2 hover:bg-[#f3f6f3]"><X size={19}/></button></div><NavLinks onNavigate={() => setMobileOpen(false)}/></aside></div>}
    <div className="min-h-screen lg:pl-[252px]">
      <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-[#e4eae5] bg-white/95 px-4 backdrop-blur sm:px-7">
        <div className="flex items-center gap-3"><button type="button" className="rounded-lg p-2 text-[#526258] hover:bg-[#f2f6f2] lg:hidden" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Menu size={20}/></button><div className="hidden text-sm text-[#7a877f] sm:block">{tenantName || "Business workspace"}</div></div>
        <div className="flex items-center gap-2"><LanguageSwitch/><button type="button" aria-label="Notifications (not yet connected)" title="Notifications are not yet connected" className="relative rounded-lg p-2 text-[#647269] hover:bg-[#f3f6f3]"><Bell size={18}/></button><div className="ml-1 flex items-center gap-2 border-l border-[#e7ece8] pl-3"><div className="grid h-8 w-8 place-items-center rounded-full bg-[#e7f1ea] text-xs font-bold text-[#176b4d]">{displayName.trim().slice(0,1).toUpperCase()}</div><div className="hidden max-w-[150px] sm:block"><div className="truncate text-xs font-semibold">{displayName}</div><div className="text-[10px] text-[#829087]">Account</div></div><ChevronDown size={14} className="hidden text-[#87938b] sm:block"/></div></div>
      </header>
      {authUnavailable && <div role="status" className="border-b border-[#f0dfbd] bg-[#fff9ed] px-5 py-3 text-xs leading-5 text-[#80551c]"><CircleHelp size={15} className="mr-2 inline"/> Authentication service is unavailable. Workspace data and protected actions are not loaded. Configure the backend before using this workspace.</div>}
      <main className="mx-auto max-w-[1440px] px-4 py-7 sm:px-7 sm:py-9">{children}</main>
    </div>
  </div>;
}
