import Link from "next/link";

export default function NotFound() {
  return <main className="grid min-h-screen place-items-center bg-[#f6f8f6] px-5"><div className="max-w-md text-center"><div className="text-sm font-bold tracking-[.15em] text-[#176b4d]">404 · NOT FOUND</div><h1 className="mt-3 text-3xl font-semibold tracking-tight">This page is unavailable.</h1><p className="mt-3 text-sm leading-6 text-[#69776f]">The address may be incorrect, or the page may have moved.</p><Link href="/" className="btn btn-primary mt-7">Return to home</Link></div></main>;
}