import { NextResponse } from "next/server";
import { z } from "zod";
import { ApiError, apiRequest } from "@/lib/api/client";

const businessIdSchema = z.string().uuid();
const updateSchema = z.object({
  legalName: z.string().trim().min(2).max(220).optional(),
  tradeName: z.string().trim().max(220).nullable().optional(),
  legalForm: z.enum(["SOLE_PROPRIETORSHIP", "PRIVATE_LIMITED_COMPANY", "SHARE_COMPANY", "PARTNERSHIP", "COOPERATIVE", "PUBLIC_ENTERPRISE", "OTHER", "UNKNOWN"]).optional(),
  registrationDate: z.string().date().nullable().optional(),
}).refine(value => Object.keys(value).length > 0, "At least one field is required");

type Context = { params: Promise<{ businessId: string }> };

function apiFailure(error: unknown) {
  if (error instanceof ApiError) {
    return NextResponse.json({ error: { code: error.code ?? "API_ERROR", message: error.message } }, { status: error.status });
  }
  return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "The business profile request could not be completed." } }, { status: 500 });
}

export async function GET(_request: Request, context: Context) {
  try {
    const { businessId } = await context.params;
    if (!businessIdSchema.safeParse(businessId).success) {
      return NextResponse.json({ error: { code: "INVALID_BUSINESS_ID", message: "A valid business identifier is required." } }, { status: 400 });
    }
    const business = await apiRequest<unknown>(`/businesses/${encodeURIComponent(businessId)}`);
    return NextResponse.json({ data: business });
  } catch (error) {
    return apiFailure(error);
  }
}

export async function PATCH(request: Request, context: Context) {
  try {
    const { businessId } = await context.params;
    if (!businessIdSchema.safeParse(businessId).success) {
      return NextResponse.json({ error: { code: "INVALID_BUSINESS_ID", message: "A valid business identifier is required." } }, { status: 400 });
    }
    const parsed = updateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Please review the business details and try again." } }, { status: 400 });
    }
    const updated = await apiRequest<unknown>(`/businesses/${encodeURIComponent(businessId)}`, {
      method: "PATCH",
      body: JSON.stringify(parsed.data),
    });
    return NextResponse.json({ data: updated });
  } catch (error) {
    return apiFailure(error);
  }
}
