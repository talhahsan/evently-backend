import type { NotificationResponseDto } from "../types/notification.response.js";
import type { NotificationRecord } from "./payload.types.js";
import { toIsoString, toOptionalIsoString } from "./utils.js";

export function mapNotificationResponse(notification: NotificationRecord): NotificationResponseDto {
  return {
    id: notification.id,
    userId: notification.userId,
    title: notification.title,
    body: notification.body,
    readAt: toOptionalIsoString(notification.readAt),
    metadata: notification.metadata,
    createdAt: toIsoString(notification.createdAt)
  };
}
