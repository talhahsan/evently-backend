import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma.config.js";

export class NotificationRepository {
  /**
   * Lists the current user's notifications with newest-first ordering.
   * @param userId The notification owner.
   * @returns The latest notification records.
   */
  async listNotifications(userId: string) {
    return prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" }
    });
  }

  /**
   * Creates a user notification for core product events.
   * @param userId The notification recipient.
   * @param title The notification title.
   * @param body The notification body.
   * @param metadata Optional structured context for clients.
   * @returns The stored notification record.
   */
  async createNotification(userId: string, title: string, body: string, metadata?: Record<string, unknown>) {
    return prisma.notification.create({
      data: {
        userId,
        title,
        body,
        metadata: metadata as Prisma.InputJsonValue | undefined
      }
    });
  }
}
