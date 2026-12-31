import { NextResponse } from "next/server";
import { z } from "zod";
import { ApiError, apiRequest } from "@/lib/api/client";

const idSchema = z.string().uuid();
const updateSchema = z.object({
  locationType: z.enum(["REGISTERED", "HEAD_OFFICE", "BRANCH", "FACTORY", "WAREHOUSE", "OTHER"]).optional(),
  region: z.string().trim().max(120).nullable().optional(),
  city: z.string().trim().max(120).nullable().optional(),
  subCity: z.string().trim().max(120).nullable().optional(),
  woreda: z.string().trim().max(120).nullable().optional(),
  kebele: z.string().trim().max(120).nullable().optional(),
  addressText: z.string().trim().max(500).nullable().optional(),
  isPrimary: z.boolean().optional(),
}).refine(value => Object.keys(value).length > 0, "At least one field is required");

type Context = { params: Promise<{ businessId: string; locationId: string }> };

export async function PATCH(request: Request, context: Context) {
  try {
    const { businessId, locationId } = await context.params;
    if (!idSchema.safeParse(businessId).success || !idSchema.safeParse(locationId).success) {
      return NextResponse.json({ error: { code: "INVALID_RESOURCE_ID", message: "Valid business and location identifiers are required." } }, { status: 400 });
    }
    const parsed = updateSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Review the location details and try again." } }, { status: 400 });
    const location = await apiRequest<unknown>(`/businesses/${encodeURIComponent(businessId)}/locations/${encodeURIComponent(locationId)}`, { method: "PATCH", body: JSON.stringify(parsed.data) });
    return NextResponse.json({ data: location });
  } catch (error) {
    if (error instanceof ApiError) return NextResponse.json({ error: { code: error.code ?? "API_ERROR", message: error.message } }, { status: error.status });
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "The location could not be updated." } }, { status: 500 });
  }
}
