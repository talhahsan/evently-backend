import type { NextFunction, Request, Response } from "express";
import { API_RESPONSES } from "../constants/app.constant.js";
import { NotificationService } from "../services/notification.service.js";
import { apiResponse } from "../utils/api_response.util.js";

export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  /**
   * Handles `GET /users/me/notifications` by returning the user's notification feed.
   * @param _req Express request object.
   * @param res Express response used to return notifications.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized notification-list response envelope.
   */
  async listNotifications(_req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.notificationService.listNotifications(res.locals.user!.id);
      res.status(200).json(apiResponse(API_RESPONSES.notification.listFetched.message, API_RESPONSES.notification.listFetched.code, result));
    } catch (error) {
      next(error);
    }
  }
}
