"use client";

import { FormEvent, useState } from "react";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { apiRequest, ApiError } from "@/lib/api/client";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await apiRequest("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
      setError("The API accepted the request but session navigation is not configured yet. Contact the administrator.");
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : "Unable to connect to the BizComply API.");
    } finally {
      setBusy(false);
    }
  }

  return <form onSubmit={submit} className="mt-8 space-y-5">
    <div><label htmlFor="email" className="mb-2 block text-sm font-semibold">Email address</label><input id="email" className="input" type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com"/></div>
    <div><label htmlFor="password" className="mb-2 block text-sm font-semibold">Password</label><div className="relative"><input id="password" className="input pr-12" type={showPassword?"text":"password"} autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password"/><button type="button" onClick={()=>setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-2 text-[#65736b]" aria-label={showPassword?"Hide password":"Show password"}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></div>
    {error && <p role="alert" className="rounded-lg border border-[#f0d2d0] bg-[#fff5f4] p-3 text-sm text-[#a33c36]">{error}</p>}
    <button disabled={busy} className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60" type="submit">{busy?<><LoaderCircle className="animate-spin" size={16}/> Signing in…</>:"Sign in"}</button>
    <p className="text-center text-xs text-[#758179]">Password recovery will be enabled when the authentication API is implemented.</p>
  </form>;
}