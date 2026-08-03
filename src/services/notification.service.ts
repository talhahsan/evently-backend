import { NotificationRepository } from "../repositories/notification.repository.js";
import { mapNotificationResponse } from "../dto/response/index.js";

export class NotificationService {
  constructor(private readonly notificationRepository: NotificationRepository) {}

  /**
   * Lists notifications for the current user.
   * @param userId The notification owner.
   * @returns The user's notification feed.
   */
  async listNotifications(userId: string) {
    try {
      return (await this.notificationRepository.listNotifications(userId)).map(mapNotificationResponse);
    } catch (error) {
      throw error;
    }
  }
}
