import { NextResponse } from "next/server";
import { z } from "zod";
import { ApiError, apiRequest } from "@/lib/api/client";

const requestSchema = z.object({
  fileName: z.string().trim().min(1).max(255),
  contentType: z.string().trim().min(1).max(160),
  sizeBytes: z.number().int().positive(),
  purpose: z.string().trim().min(1).max(80),
});
const responseSchema = z.object({
  documentId: z.string().uuid(),
  uploadUrl: z.string().url().refine(value => new URL(value).protocol === "https:"),
  method: z.literal("PUT"),
  requiredHeaders: z.record(z.string(), z.string()),
  expiresAt: z.string().datetime(),
});
type Context = { params: Promise<{ businessId: string }> };

export async function POST(request: Request, context: Context) {
  const { businessId } = await context.params;
  if (!z.string().uuid().safeParse(businessId).success) return NextResponse.json({ error: { code: "INVALID_BUSINESS_ID", message: "The business identifier is invalid." } }, { status: 400 });
  try {
    const parsed = requestSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "The file details are invalid." } }, { status: 400 });
    const result = await apiRequest<unknown>(`/businesses/${encodeURIComponent(businessId)}/documents/upload-intents`, { method: "POST", body: JSON.stringify(parsed.data) });
    const validated = responseSchema.safeParse(result);
    if (!validated.success) return NextResponse.json({ error: { code: "INVALID_UPLOAD_INTENT", message: "The document service returned an invalid upload instruction." } }, { status: 502 });
    return NextResponse.json({ data: validated.data }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof ApiError) return NextResponse.json({ error: { code: error.code ?? "API_ERROR", message: error.message } }, { status: error.status });
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "A secure upload could not be started." } }, { status: 500 });
  }
}
