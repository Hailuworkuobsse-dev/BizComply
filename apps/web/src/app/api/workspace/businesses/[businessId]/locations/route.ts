import { NextResponse } from "next/server";
import { z } from "zod";
import { ApiError, apiRequest } from "@/lib/api/client";

const idSchema = z.string().uuid();
const locationType = z.enum(["REGISTERED", "HEAD_OFFICE", "BRANCH", "FACTORY", "WAREHOUSE", "OTHER"]);
const locationSchema = z.object({
  locationType,
  region: z.string().trim().max(120).nullable().optional(),
  city: z.string().trim().max(120).nullable().optional(),
  subCity: z.string().trim().max(120).nullable().optional(),
  woreda: z.string().trim().max(120).nullable().optional(),
  kebele: z.string().trim().max(120).nullable().optional(),
  addressText: z.string().trim().max(500).nullable().optional(),
  isPrimary: z.boolean().optional(),
}).refine(value => [value.region, value.city, value.subCity, value.woreda, value.kebele, value.addressText].some(item => typeof item === "string" && item.trim().length > 0), "At least one address field is required");

type Context = { params: Promise<{ businessId: string }> };

function failure(error: unknown) {
  if (error instanceof ApiError) return NextResponse.json({ error: { code: error.code ?? "API_ERROR", message: error.message } }, { status: error.status });
  return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "The location request could not be completed." } }, { status: 500 });
}

export async function GET(_request: Request, context: Context) {
  try {
    const { businessId } = await context.params;
    if (!idSchema.safeParse(businessId).success) return NextResponse.json({ error: { code: "INVALID_BUSINESS_ID", message: "A valid business identifier is required." } }, { status: 400 });
    const locations = await apiRequest<unknown[]>(`/businesses/${encodeURIComponent(businessId)}/locations`);
    return NextResponse.json({ data: locations });
  } catch (error) { return failure(error); }
}

export async function POST(request: Request, context: Context) {
  try {
    const { businessId } = await context.params;
    if (!idSchema.safeParse(businessId).success) return NextResponse.json({ error: { code: "INVALID_BUSINESS_ID", message: "A valid business identifier is required." } }, { status: 400 });
    const parsed = locationSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Provide a location type and at least one address field." } }, { status: 400 });
    const location = await apiRequest<unknown>(`/businesses/${encodeURIComponent(businessId)}/locations`, { method: "POST", body: JSON.stringify(parsed.data) });
    return NextResponse.json({ data: location }, { status: 201 });
  } catch (error) { return failure(error); }
}
