import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Brand } from "@/components/brand";
import { LoginForm } from "@/features/auth/login-form";

export default function LoginPage() {
  return <main className="grid min-h-screen bg-white lg:grid-cols-[1fr_.85fr]">
    <section className="flex flex-col px-7 py-8 sm:px-12 lg:px-20"><Brand/><div className="mx-auto my-auto w-full max-w-[420px] py-16"><Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-[#6b786f]"><ArrowLeft size={15}/> Back to home</Link><div className="eyebrow">Welcome back</div><h1 className="mt-3 text-4xl font-semibold tracking-[-.05em]">Sign in to BizComply</h1><p className="mt-3 text-sm leading-6 text-[#6b786f]">Access your business workspace and compliance activities.</p><LoginForm/><p className="mt-8 text-xs leading-5 text-[#78857d]">Your account is authenticated by the BizComply API. No password is stored in this browser.</p></div></section>
    <aside className="hidden flex-col justify-between bg-[#123f31] p-12 text-white lg:flex"><div className="max-w-[480px] pt-12"><ShieldCheck size={32} className="text-[#9bd1b5]"/><h2 className="mt-8 text-4xl font-semibold leading-tight tracking-[-.04em]">Keep important business responsibilities in view.</h2><p className="mt-5 leading-7 text-[#c5dacf]">A clearer way to organize business information, obligations, evidence, and follow-up.</p></div><div className="text-xs text-[#b5cfc0]">Secure access · Clear sources · Practical workflows</div></aside>
  </main>;
}