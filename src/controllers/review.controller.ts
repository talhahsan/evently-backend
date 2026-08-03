import type { NextFunction, Request, Response } from "express";
import { API_RESPONSES } from "../constants/app.constant.js";
import type { CreateReviewRequestDto } from "../dto/request/review.request.js";
import { ReviewService } from "../services/review.service.js";
import { apiResponse } from "../utils/api_response.util.js";

export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  /**
   * Handles `POST /reviews` by creating or updating an attendee review.
   * @param req Express request carrying the review payload.
   * @param res Express response used to return the review result.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized review response envelope.
   */
  async createReview(req: Request<unknown, unknown, CreateReviewRequestDto>, res: Response, next: NextFunction) {
    try {
      const result = await this.reviewService.createReview(res.locals.user!.id, req.body);
      res.status(201).json(apiResponse(API_RESPONSES.review.saved.message, API_RESPONSES.review.saved.code, result));
    } catch (error) {
      next(error);
    }
  }
}
