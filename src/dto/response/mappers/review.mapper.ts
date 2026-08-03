import type { ReviewResponseDto } from "../types/review.response.js";
import type { ReviewRecord } from "./payload.types.js";
import { toIsoString } from "./utils.js";

export function mapReviewResponse(review: ReviewRecord): ReviewResponseDto {
  return {
    id: review.id,
    userId: review.userId,
    eventId: review.eventId,
    rating: review.rating,
    comment: review.comment,
    createdAt: toIsoString(review.createdAt),
    updatedAt: toIsoString(review.updatedAt)
  };
}
