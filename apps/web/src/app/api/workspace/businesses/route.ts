import { NextResponse } from "next/server";
import { z } from "zod";
import { ApiError, apiRequest } from "@/lib/api/client";

const createBusinessSchema = z.object({
  tenantId: z.string().uuid(),
  legalName: z.string().trim().min(2).max(220),
  tradeName: z.string().trim().max(220).optional().or(z.literal("")),
  legalForm: z.enum(["SOLE_PROPRIETORSHIP", "PRIVATE_LIMITED_COMPANY", "SHARE_COMPANY", "PARTNERSHIP", "COOPERATIVE", "PUBLIC_ENTERPRISE", "OTHER", "UNKNOWN"]),
  establishmentDate: z.string().date().optional().or(z.literal("")),
  jurisdiction: z.object({
    countryCode: z.literal("ET"),
    regionCode: z.string().trim().max(30).optional().or(z.literal("")),
    city: z.string().trim().max(120).optional().or(z.literal("")),
    subCity: z.string().trim().max(120).optional().or(z.literal("")),
    woreda: z.string().trim().max(120).optional().or(z.literal("")),
  }),
  preferredLanguage: z.enum(["en", "am"]),
  timezone: z.literal("Africa/Addis_Ababa"),
});

type Session = { memberships?: Array<{ tenantId: string; status: string }> };

export async function POST(request: Request) {
  try {
    const input = createBusinessSchema.safeParse(await request.json());
    if (!input.success) return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Please check the business details and try again." } }, { status: 400 });

    const session = await apiRequest<Session>("/auth/me");
    const membership = session.memberships?.find(item => item.tenantId === input.data.tenantId && item.status === "ACTIVE");
    if (!membership) return NextResponse.json({ error: { code: "TENANT_ACCESS_DENIED", message: "You do not have access to this workspace." } }, { status: 403 });

    const { tenantId, ...payload } = input.data;
    const business = await apiRequest<unknown>(`/tenants/${encodeURIComponent(tenantId)}/businesses`, {
      method: "POST",
      body: JSON.stringify({
        legalName: payload.legalName,
        ...(payload.tradeName ? { tradeName: payload.tradeName } : {}),
        legalForm: payload.legalForm,
        ...(payload.establishmentDate ? { registrationDate: payload.establishmentDate } : {}),
        jurisdiction: {
          countryCode: "ET",
          ...(payload.jurisdiction.regionCode ? { regionCode: payload.jurisdiction.regionCode } : {}),
          ...(payload.jurisdiction.city ? { city: payload.jurisdiction.city } : {}),
          ...(payload.jurisdiction.subCity ? { subCity: payload.jurisdiction.subCity } : {}),
          ...(payload.jurisdiction.woreda ? { woreda: payload.jurisdiction.woreda } : {}),
        },
        preferredLanguage: payload.preferredLanguage,
        timezone: payload.timezone,
      }),
    });
    return NextResponse.json({ data: business }, { status: 201 });
  } catch (error) {
    if (error instanceof ApiError) return NextResponse.json({ error: { code: error.code ?? "API_ERROR", message: error.message } }, { status: error.status });
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "The business profile could not be created." } }, { status: 500 });
  }
}
