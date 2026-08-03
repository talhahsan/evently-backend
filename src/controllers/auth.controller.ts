import type { NextFunction, Request, Response } from "express";
import { API_RESPONSES } from "../constants/app.constant.js";
import { apiResponse } from "../utils/api_response.util.js";
import type { LoginRequestDto, RefreshTokenRequestDto } from "../dto/request/auth.request.js";
import { AuthService } from "../services/auth.service.js";

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * Handles `POST /auth/login` by validating credentials and returning access tokens.
   * @param req Express request carrying the login payload.
   * @param res Express response used to return tokens and user data.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized auth response envelope.
   */
  async login(req: Request<unknown, unknown, LoginRequestDto>, res: Response, next: NextFunction) {
    try {
      const result = await this.authService.login(req.body);
      res.status(200).json(apiResponse(API_RESPONSES.auth.loginSuccess.message, API_RESPONSES.auth.loginSuccess.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `POST /auth/refresh` by exchanging a refresh token for fresh tokens.
   * @param req Express request carrying the refresh token payload.
   * @param res Express response used to return the refreshed token set.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized refresh response envelope.
   */
  async refresh(req: Request<unknown, unknown, RefreshTokenRequestDto>, res: Response, next: NextFunction) {
    try {
      const result = await this.authService.refresh(req.body);
      res.status(200).json(apiResponse(API_RESPONSES.auth.refreshSuccess.message, API_RESPONSES.auth.refreshSuccess.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `POST /auth/logout` by revoking the current user's refresh token.
   * @param _req Express request object.
   * @param res Express response used to return the logout confirmation.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized logout response envelope.
   */
  async logout(_req: Request, res: Response, next: NextFunction) {
    try {
      await this.authService.logout(res.locals.user!.id);
      res.status(200).json(apiResponse(API_RESPONSES.auth.logoutSuccess.message, API_RESPONSES.auth.logoutSuccess.code, null));
    } catch (error) {
      next(error);
    }
  }
}
