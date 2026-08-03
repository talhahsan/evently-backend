import { z } from "zod";

export const uuidParamSchema = z.object({
  id: z.string().uuid()
});

export const eventIdParamSchema = z.object({
  eventId: z.string().uuid()
});

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(50).optional()
});
