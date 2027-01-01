"use client";

import { ChangeEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/language-provider";

type UploadIntent = { documentId: string; uploadUrl: string; method: "PUT"; requiredHeaders: Record<string,string>; expiresAt: string };
export function DocumentUploadForm({ businessId }: { businessId: string }) {
  const router = useRouter();
  const { language } = useLanguage();
  const am = language === "am";
  const [file, setFile] = useState<File | null>(null);
  const [purpose, setPurpose] = useState("GENERAL");
  const [phase, setPhase] = useState<"idle"|"intent"|"upload"|"confirm">("idle");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  async function choose(event: ChangeEvent<HTMLInputElement>) { setFile(event.target.files?.[0] ?? null); setError(""); setNotice(""); }
  async function upload() {
    if (!file) return;
    setPhase("intent"); setError(""); setNotice("");
    try {
      const intentResponse = await fetch(`/api/workspace/businesses/${encodeURIComponent(businessId)}/documents/upload-intents`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileName: file.name, contentType: file.type || "application/octet-stream", sizeBytes: file.size, purpose }),
      });
      const intentPayload = await intentResponse.json().catch(() => null);
      if (!intentResponse.ok) throw new Error(intentPayload?.error?.message || "Secure upload could not be started.");
      const intent = intentPayload?.data as UploadIntent | undefined;
      if (!intent || intent.method !== "PUT" || !intent.documentId || !intent.uploadUrl || new URL(intent.uploadUrl).protocol !== "https:") throw new Error("The upload service returned an invalid upload instruction.");
      if (Date.parse(intent.expiresAt) <= Date.now()) throw new Error("The upload instruction has expired. Please try again.");
      setPhase("upload");
      const uploaded = await fetch(intent.uploadUrl, { method: "PUT", headers: intent.requiredHeaders, body: file, cache: "no-store" });
      if (!uploaded.ok) throw new Error("The file transfer failed. The document has not been confirmed.");
      setPhase("confirm");
      const complete = await fetch(`/api/workspace/documents/${encodeURIComponent(intent.documentId)}/complete-upload`, { method: "POST" });
      const completePayload = await complete.json().catch(() => null);
      if (!complete.ok) throw new Error(completePayload?.error?.message || "The backend could not confirm the upload.");
      setNotice(am ? "ፋይሉ ተልኳል፤ የማረጋገጥና የማጣራት ሂደት ይቀጥላል።" : "File transferred. Backend scanning and processing will continue.");
      setFile(null); router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "The file could not be uploaded."); }
    finally { setPhase("idle"); }
  }
  const busy = phase !== "idle";
  return <section className="rounded-2xl border border-[#e2e9e3] bg-white p-5 sm:p-6">
    <h2 className="text-lg font-semibold">{am ? "ሰነድ ጫን" : "Upload a document"}</h2>
    <p className="mt-1 text-xs leading-5 text-[#829087]">{am ? "የሰነድ ጭነት በጊዜያዊ የደህንነት አገናኝ ይከናወናል። ጭነቱ ማለት ሰነዱ ተረጋግጧል ማለት አይደለም።" : "Files are transferred using a short-lived upload instruction. Uploading does not mean the document is verified."}</p>
    {error && <p role="alert" className="mt-3 rounded-lg bg-[#fff5f3] p-3 text-xs text-[#a13f35]">{error}</p>}
    {notice && <p role="status" className="mt-3 rounded-lg bg-[#f0f7f1] p-3 text-xs text-[#28613e]">{notice}</p>}
    <div className="mt-4 grid gap-4 sm:grid-cols-2">
      <label className="text-xs font-semibold text-[#44534a]">{am ? "ፋይል" : "File"}<input type="file" disabled={busy} onChange={choose} className="mt-1.5 block w-full text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-[#edf6f0] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#176b4d]"/></label>
      <label className="text-xs font-semibold text-[#44534a]">{am ? "የሰነድ ዓላማ" : "Document purpose"}<select value={purpose} disabled={busy} onChange={event=>setPurpose(event.target.value)} className="mt-1.5 min-h-10 w-full rounded-lg border border-[#dce5de] bg-white px-3 text-sm"><option value="GENERAL">General</option><option value="BUSINESS_LICENSE">Business licence</option><option value="TAX">Tax record</option><option value="IDENTITY">Identity / ownership</option><option value="EVIDENCE">Compliance evidence</option></select></label>
    </div>
    {file && <p className="mt-3 text-xs text-[#758178]">{file.name} · {file.size.toLocaleString()} bytes</p>}
    <div className="mt-4 flex justify-end"><button type="button" disabled={!file || busy} onClick={()=>void upload()} className="min-h-10 rounded-lg bg-[#176b4d] px-4 text-xs font-semibold text-white disabled:opacity-50">{phase==="intent" ? "Requesting upload…" : phase==="upload" ? "Transferring file…" : phase==="confirm" ? "Confirming upload…" : (am ? "ሰነድ ላክ" : "Upload file")}</button></div>
  </section>;
}
