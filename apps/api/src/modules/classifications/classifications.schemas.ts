import { z } from "zod";

export const releaseIdSchema = z.string().uuid();
export const entryIdSchema = z.string().uuid();

export const searchEntriesSchema = z.object({
  q: z.string().trim().max(120).optional(),
  parentId: z.string().uuid().optional(),
  leafOnly: z.enum(["true", "false"]).optional(),
  language: z.string().trim().min(2).max(8).default("en"),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});
