import type { NextFunction, Request, Response } from "express";
import { API_RESPONSES } from "../constants/app.constant.js";
import { BaseController } from "./base.controller.js";
import { FavoriteService } from "../services/favorite.service.js";
import { apiResponse } from "../utils/api_response.util.js";

export class FavoriteController extends BaseController {
  constructor(private readonly favoriteService: FavoriteService) {
    super();
  }

  /**
   * Handles `POST /favorites` by saving an event for the current attendee.
   * @param req Express request carrying the target event ID.
   * @param res Express response used to return the favorite record.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized save-favorite response envelope.
   */
  async saveFavorite(req: Request<unknown, unknown, { eventId: string }>, res: Response, next: NextFunction) {
    try {
      const result = await this.favoriteService.saveEvent(res.locals.user!.id, req.body.eventId);
      res.status(201).json(apiResponse(API_RESPONSES.favorite.created.message, API_RESPONSES.favorite.created.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `DELETE /favorites/:eventId` by removing a saved event.
   * @param req Express request carrying the target event ID.
   * @param res Express response used to return the delete confirmation.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized remove-favorite response envelope.
   */
  async removeFavorite(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.favoriteService.unsaveEvent(
        res.locals.user!.id,
        this.getParam(req.params.eventId)
      );
      res.status(200).json(apiResponse(API_RESPONSES.favorite.removed.message, API_RESPONSES.favorite.removed.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `GET /favorites` by returning saved events for the current attendee.
   * @param _req Express request object.
   * @param res Express response used to return saved events.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized favorite-list response envelope.
   */
  async listFavorites(_req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.favoriteService.listFavorites(res.locals.user!.id);
      res.status(200).json(apiResponse(API_RESPONSES.favorite.listFetched.message, API_RESPONSES.favorite.listFetched.code, result));
    } catch (error) {
      next(error);
    }
  }
}
