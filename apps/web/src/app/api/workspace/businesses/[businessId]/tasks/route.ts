import { NextResponse } from "next/server";
import { z } from "zod";
import { ApiError, apiRequest } from "@/lib/api/client";

const schema = z.object({
  title: z.string().trim().min(2).max(220),
  description: z.string().trim().max(4000).optional().or(z.literal("")),
  dueDate: z.string().date().optional().or(z.literal("")),
  priority: z.string().trim().min(1).max(30).optional(),
  assignedToId: z.string().uuid().optional(),
  obligationId: z.string().uuid().optional(),
});

type Context = { params: Promise<{ businessId: string }> };

export async function POST(request: Request, context: Context) {
  const { businessId } = await context.params;
  if (!z.string().uuid().safeParse(businessId).success) {
    return NextResponse.json({ error: { code: "INVALID_BUSINESS_ID", message: "The business identifier is invalid." } }, { status: 400 });
  }
  try {
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Please check the task details." } }, { status: 400 });
    const input = parsed.data;
    const result = await apiRequest<unknown>(`/businesses/${encodeURIComponent(businessId)}/tasks`, {
      method: "POST",
      body: JSON.stringify({
        title: input.title,
        ...(input.description ? { description: input.description } : {}),
        ...(input.dueDate ? { dueDate: input.dueDate } : {}),
        ...(input.priority ? { priority: input.priority } : {}),
        ...(input.assignedToId ? { assignedToId: input.assignedToId } : {}),
        ...(input.obligationId ? { obligationId: input.obligationId } : {}),
      }),
    });
    return NextResponse.json({ data: result }, { status: 201 });
  } catch (error) {
    if (error instanceof ApiError) return NextResponse.json({ error: { code: error.code ?? "API_ERROR", message: error.message } }, { status: error.status });
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "The task could not be created." } }, { status: 500 });
  }
}
