import { z } from "zod";
import { VALIDATION_MESSAGES } from "../constants/app.constant.js";

const ticketTypeSchema = z.object({
  name: z.string().min(1),
  price: z.number().nonnegative(),
  quantity: z.number().int().positive(),
  salesStartAt: z.string().datetime(),
  salesEndAt: z.string().datetime(),
  perUserLimit: z.number().int().positive()
});

const mediaSchema = z.object({
  url: z.string().url(),
  altText: z.string().optional()
});

export const createEventSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  summary: z.string().min(1),
  description: z.string().min(1),
  startAt: z.string().datetime(),
  endAt: z.string().datetime(),
  featured: z.boolean().optional(),
  categoryId: z.string().uuid(),
  venueId: z.string().uuid(),
  media: z.array(mediaSchema).optional(),
  ticketTypes: z.array(ticketTypeSchema).min(1)
});

export const updateEventSchema = createEventSchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  { message: VALIDATION_MESSAGES.eventUpdateRequiresField }
);
