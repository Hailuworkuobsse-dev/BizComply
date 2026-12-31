"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

export function LoginForm() {
  const router = useRouter();
  const { t } = useLanguage();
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
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const payload = await response.json().catch(() => null) as { error?: { message?: string } } | null;
      if (!response.ok) throw new Error(payload?.error?.message ?? t("signInFailed"));
      router.push("/workspace");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t("apiUnavailable"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-5">
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-semibold">{t("email")}</label>
        <input id="email" className="input" type="email" autoComplete="username" required value={email} onChange={event => setEmail(event.target.value)} placeholder={t("emailPlaceholder")} />
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-semibold">{t("password")}</label>
        <div className="relative">
          <input id="password" className="input pr-12" type={showPassword ? "text" : "password"} autoComplete="current-password" required value={password} onChange={event => setPassword(event.target.value)} placeholder={t("passwordPlaceholder")} />
          <button type="button" onClick={() => setShowPassword(value => !value)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-2 text-[#65736b]" aria-label={showPassword ? t("hidePassword") : t("showPassword")}>
            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>
      </div>
      {error && <p role="alert" className="rounded-lg border border-[#f0d2d0] bg-[#fff5f4] p-3 text-sm text-[#a33c36]">{error}</p>}
      <button disabled={busy} className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60" type="submit">
        {busy ? <><LoaderCircle className="animate-spin" size={16} /> {t("signingIn")}</> : t("signIn")}
      </button>
      <p className="text-center text-xs text-[#758179]">{t("recoveryUnavailable")}</p>
    </form>
  );
}
