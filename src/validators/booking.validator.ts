import { z } from "zod";

export const createBookingSchema = z.object({
  eventId: z.string().uuid(),
  paymentStatus: z.enum(["PENDING", "PAID", "FAILED", "REFUNDED"]).optional(),
  items: z.array(
    z.object({
      ticketTypeId: z.string().uuid(),
      quantity: z.number().int().positive()
    })
  ).min(1)
});

export const createCheckInSchema = z.object({
  bookingId: z.string().uuid(),
  eventId: z.string().uuid()
});
