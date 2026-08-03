import { z } from "zod";

export const createFavoriteSchema = z.object({
  eventId: z.string().uuid()
});
