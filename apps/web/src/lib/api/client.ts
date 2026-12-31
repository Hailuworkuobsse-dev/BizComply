import "server-only";
import { cookies } from "next/headers";

export class ApiError extends Error {
  constructor(message: string, public readonly status: number, public readonly code?: string) {
    super(message);
    this.name = "ApiError";
  }
}

const apiOrigin = process.env.BIZCOMPLY_API_URL;

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!apiOrigin) throw new ApiError("The BizComply API URL is not configured.", 503, "API_NOT_CONFIGURED");
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.getAll().map(({ name, value }) => `${name}=${value}`).join("; ");
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  if (init.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  if (cookieHeader) headers.set("Cookie", cookieHeader);

  const response = await fetch(`${apiOrigin.replace(/\/$/, "")}/api/v1${path}`, {
    ...init,
    headers,
    cache: "no-store",
    signal: init.signal ?? AbortSignal.timeout(10000),
  });
  const payload = await response.json().catch(() => null) as { data?: T; error?: { message?: string; code?: string } } | null;
  if (!response.ok) throw new ApiError(payload?.error?.message ?? "The request could not be completed.", response.status, payload?.error?.code);
  if (!payload || !("data" in payload)) throw new ApiError("The API returned an unexpected response.", response.status, "INVALID_RESPONSE");
  return payload.data as T;
}
