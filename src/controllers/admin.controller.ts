import type { NextFunction, Request, Response } from "express";
import { API_RESPONSES } from "../constants/app.constant.js";
import { AdminService } from "../services/admin.service.js";
import { apiResponse } from "../utils/api_response.util.js";

export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  /**
   * Handles `GET /admin/users` by returning the admin-facing user list.
   * @param _req Express request object.
   * @param res Express response used to return users.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized admin-user-list response envelope.
   */
  async listUsers(_req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.adminService.listUsers();
      res.status(200).json(apiResponse(API_RESPONSES.admin.usersFetched.message, API_RESPONSES.admin.usersFetched.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `GET /admin/events` by returning the admin-facing event list.
   * @param _req Express request object.
   * @param res Express response used to return events.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized admin-event-list response envelope.
   */
  async listEvents(_req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.adminService.listEvents();
      res.status(200).json(apiResponse(API_RESPONSES.admin.eventsFetched.message, API_RESPONSES.admin.eventsFetched.code, result));
    } catch (error) {
      next(error);
    }
  }
}
