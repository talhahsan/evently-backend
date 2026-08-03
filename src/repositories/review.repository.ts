import { prisma } from "../config/prisma.config.js";
import type { CreateReviewRequestDto } from "../dto/request/review.request.js";

export class ReviewRepository {
  /**
   * Finds a confirmed attendee booking to enforce review eligibility.
   * @param userId The attendee leaving the review.
   * @param eventId The event being reviewed.
   * @returns A qualifying booking if one exists.
   */
  async findEligibleBooking(userId: string, eventId: string) {
    return prisma.booking.findFirst({
      where: {
        userId,
        eventId,
        bookingStatus: "CONFIRMED"
      }
    });
  }

  /**
   * Creates or updates a single attendee review per event.
   * @param userId The attendee leaving the review.
   * @param data The rating and comment payload.
   * @returns The stored review record.
   */
  async upsertReview(userId: string, data: CreateReviewRequestDto) {
    return prisma.review.upsert({
      where: {
        userId_eventId: {
          userId,
          eventId: data.eventId
        }
      },
      update: {
        rating: data.rating,
        comment: data.comment
      },
      create: {
        userId,
        eventId: data.eventId,
        rating: data.rating,
        comment: data.comment
      }
    });
  }
}
