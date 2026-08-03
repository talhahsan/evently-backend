import { prisma } from "../config/prisma.config.js";

export class FavoriteRepository {
  /**
   * Toggles a saved-event record on for a user.
   * @param userId The attendee saving the event.
   * @param eventId The event being saved.
   * @returns The saved favorite record.
   */
  async createFavorite(userId: string, eventId: string) {
    return prisma.favorite.upsert({
      where: {
        userId_eventId: {
          userId,
          eventId
        }
      },
      update: {},
      create: { userId, eventId },
      include: {
        event: {
          include: {
            category: true,
            venue: true
          }
        }
      }
    });
  }

  /**
   * Removes a saved-event record for a user.
   * @param userId The attendee unsaving the event.
   * @param eventId The event being removed from favorites.
   * @returns The delete result.
   */
  async deleteFavorite(userId: string, eventId: string) {
    return prisma.favorite.deleteMany({
      where: { userId, eventId }
    });
  }

  /**
   * Lists saved events for the current attendee.
   * @param userId The attendee whose favorites are being requested.
   * @returns The favorite records with event detail.
   */
  async listFavorites(userId: string) {
    return prisma.favorite.findMany({
      where: { userId },
      include: {
        event: {
          include: {
            category: true,
            venue: true
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });
  }
}
