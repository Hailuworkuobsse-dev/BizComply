import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label="BizComply home">
      <span className={`grid h-9 w-9 place-items-center rounded-xl ${light ? "bg-white/12 text-white" : "bg-[#e6f2eb] text-[#146b50]"}`}>
        <ShieldCheck size={21} strokeWidth={2.2} />
      </span>
      <span className={`text-[19px] font-bold tracking-[-0.04em] ${light ? "text-white" : "text-[#17231f]"}`}>BizComply<span className="text-[#1b8a64]">.</span></span>
    </Link>
  );
}