import { ReviewEligibilityError } from "../errors/app.error.js";
import { ReviewRepository } from "../repositories/review.repository.js";
import type { CreateReviewRequestDto } from "../dto/request/review.request.js";
import { mapReviewResponse } from "../dto/response/index.js";

export class ReviewService {
  constructor(private readonly reviewRepository: ReviewRepository) {}

  /**
   * Creates or updates a review, enforcing confirmed-attendee eligibility.
   * @param userId The attendee leaving the review.
   * @param data The rating and comment payload.
   * @returns The stored review record.
   */
  async createReview(userId: string, data: CreateReviewRequestDto) {
    try {
      const booking = await this.reviewRepository.findEligibleBooking(userId, data.eventId);
      if (!booking) {
        throw new ReviewEligibilityError();
      }

      return mapReviewResponse(await this.reviewRepository.upsertReview(userId, data));
    } catch (error) {
      throw error;
    }
  }
}
