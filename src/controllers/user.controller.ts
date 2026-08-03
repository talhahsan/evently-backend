import type { NextFunction, Request, Response } from "express";
import { API_RESPONSES } from "../constants/app.constant.js";
import type { UpdateProfileRequestDto } from "../dto/request/user.request.js";
import { UserService } from "../services/user.service.js";
import { apiResponse } from "../utils/api_response.util.js";

export class UserController {
  constructor(private readonly userService: UserService) {}

  /**
   * Handles `GET /users/me` by returning the authenticated user's profile.
   * @param _req Express request object.
   * @param res Express response used to return the profile payload.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized profile response envelope.
   */
  async getMe(_req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.userService.getMe(res.locals.user!.id);
      res.status(200).json(apiResponse(API_RESPONSES.user.profileFetched.message, API_RESPONSES.user.profileFetched.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `PATCH /users/me` by updating the authenticated user's profile.
   * @param req Express request carrying the profile update payload.
   * @param res Express response used to return the updated profile.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized profile update response envelope.
   */
  async updateMe(req: Request<unknown, unknown, UpdateProfileRequestDto>, res: Response, next: NextFunction) {
    try {
      const result = await this.userService.updateMe(res.locals.user!.id, req.body);
      res.status(200).json(apiResponse(API_RESPONSES.user.profileUpdated.message, API_RESPONSES.user.profileUpdated.code, result));
    } catch (error) {
      next(error);
    }
  }
}
