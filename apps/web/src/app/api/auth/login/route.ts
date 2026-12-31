import { NextRequest } from "next/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const apiOrigin = process.env.BIZCOMPLY_API_URL;
  if (!apiOrigin) {
    return Response.json({ error: { code: "API_NOT_CONFIGURED", message: "The BizComply API is not configured. Sign-in is unavailable." } }, { status: 503 });
  }

  let body: string;
  try {
    body = await request.text();
    JSON.parse(body);
  } catch {
    return Response.json({ error: { code: "INVALID_REQUEST", message: "A valid JSON sign-in request is required." } }, { status: 400 });
  }

  try {
    const upstream = await fetch(`${apiOrigin.replace(/\\/$/, "")}/api/v1/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    const headers = new Headers({ "Content-Type": upstream.headers.get("content-type") ?? "application/json" });
    for (const cookie of upstream.headers.getSetCookie()) headers.append("Set-Cookie", cookie);
    return new Response(await upstream.text(), { status: upstream.status, headers });
  } catch {
    return Response.json({ error: { code: "API_UNAVAILABLE", message: "The BizComply API could not be reached. Please try again later." } }, { status: 503 });
  }
}
