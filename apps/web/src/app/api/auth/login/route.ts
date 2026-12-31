import { NextRequest } from "next/server";
import { normalizeApiOrigin } from "@/lib/api/url.mjs";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  let apiOrigin: string;
  try {
    apiOrigin = normalizeApiOrigin(process.env.BIZCOMPLY_API_URL);
  } catch {
    return Response.json({ error: { code: "API_NOT_CONFIGURED", message: "The BizComply API is not configured correctly. Sign-in is unavailable." } }, { status: 503 });
  }

  let body: string;
  try {
    body = await request.text();
    const parsed: unknown = JSON.parse(body);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid body");
  } catch {
    return Response.json({ error: { code: "INVALID_REQUEST", message: "A valid JSON sign-in request is required." } }, { status: 400 });
  }

  try {
    const upstream = await fetch(`${apiOrigin}/api/v1/auth/login`, {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body, cache: "no-store", signal: AbortSignal.timeout(10000),
    });
    const headers = new Headers({ "Content-Type": upstream.headers.get("content-type") ?? "application/json", "Cache-Control": "no-store" });
    for (const cookie of upstream.headers.getSetCookie()) headers.append("Set-Cookie", cookie);
    return new Response(await upstream.text(), { status: upstream.status, headers });
  } catch {
    return Response.json({ error: { code: "API_UNAVAILABLE", message: "The BizComply API could not be reached. Please try again later." } }, { status: 503 });
  }
}
