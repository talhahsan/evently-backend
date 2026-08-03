import { z } from "zod";

export const updateProfileSchema = z.object({
  fullName: z.string().min(1).optional(),
  avatarUrl: z.string().url().optional(),
  organizerEnabled: z.boolean().optional(),
  organizerProfile: z.object({
    displayName: z.string().min(1),
    bio: z.string().optional(),
    phoneNumber: z.string().min(3).optional()
  }).optional()
});
