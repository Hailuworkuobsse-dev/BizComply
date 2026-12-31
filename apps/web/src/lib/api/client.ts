import "server-only";
import { cookies } from "next/headers";
import { normalizeApiOrigin } from "./url.mjs";

export class ApiError extends Error {
  constructor(message: string, public readonly status: number, public readonly code?: string) {
    super(message);
    this.name = "ApiError";
  }
}

function getApiOrigin() {
  try {
    return normalizeApiOrigin(process.env.BIZCOMPLY_API_URL);
  } catch {
    throw new ApiError("The BizComply API URL is not configured correctly.", 503, "API_NOT_CONFIGURED");
  }
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!path.startsWith("/") || path.startsWith("//")) throw new ApiError("An invalid API path was supplied.", 400, "INVALID_API_PATH");
  const apiOrigin = getApiOrigin();
  const cookieName = process.env.BIZCOMPLY_SESSION_COOKIE_NAME;
  const cookieStore = await cookies();
  const sessionCookie = cookieName ? cookieStore.get(cookieName) : undefined;
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  if (init.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  if (sessionCookie) headers.set("Cookie", `${sessionCookie.name}=${sessionCookie.value}`);

  let response: Response;
  try {
    response = await fetch(`${apiOrigin}/api/v1${path}`, { ...init, headers, cache: "no-store", signal: init.signal ?? AbortSignal.timeout(10000) });
  } catch {
    throw new ApiError("The BizComply API could not be reached.", 503, "API_UNAVAILABLE");
  }

  const payload = await response.json().catch(() => null) as { data?: T; error?: { message?: string; code?: string } } | null;
  if (!response.ok) throw new ApiError(payload?.error?.message ?? "The request could not be completed.", response.status, payload?.error?.code);
  if (!payload || !("data" in payload)) throw new ApiError("The API returned an unexpected response.", response.status, "INVALID_RESPONSE");
  return payload.data as T;
}
