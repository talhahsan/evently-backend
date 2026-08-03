import type { Prisma } from "@prisma/client";

export interface NotificationResponseDto {
  id: string;
  userId: string;
  title: string;
  body: string;
  readAt: string | null;
  metadata: Prisma.JsonValue | null;
  createdAt: string;
}
