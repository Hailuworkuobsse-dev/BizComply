import { NextResponse } from "next/server";
import { z } from "zod";
import { ApiError, apiRequest } from "@/lib/api/client";
type Context = { params: Promise<{ documentId: string }> };
export async function POST(_request: Request, context: Context) {
  const { documentId } = await context.params;
  if (!z.string().uuid().safeParse(documentId).success) return NextResponse.json({ error: { code: "INVALID_DOCUMENT_ID", message: "The document identifier is invalid." } }, { status: 400 });
  try {
    const result = await apiRequest<unknown>(`/documents/${encodeURIComponent(documentId)}/complete-upload`, { method: "POST", body: JSON.stringify({}) });
    return NextResponse.json({ data: result }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof ApiError) return NextResponse.json({ error: { code: error.code ?? "API_ERROR", message: error.message } }, { status: error.status });
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "The uploaded document could not be confirmed." } }, { status: 500 });
  }
}
