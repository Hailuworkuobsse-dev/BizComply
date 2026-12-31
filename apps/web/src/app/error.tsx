"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="grid min-h-screen place-items-center bg-[#f6f8f6] px-5"><div className="max-w-md rounded-2xl border border-[#e4eae5] bg-white p-7"><div className="text-sm font-bold text-[#a33c36]">Something went wrong</div><h1 className="mt-2 text-2xl font-semibold">We could not load this page.</h1><p className="mt-3 text-sm leading-6 text-[#69776f]">Try again. If the problem continues, contact support and include the time of the error.</p><button className="btn btn-primary mt-6" onClick={reset}>Try again</button></div></main>;
}