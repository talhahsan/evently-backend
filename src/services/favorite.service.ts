import { FavoriteRepository } from "../repositories/favorite.repository.js";
import { mapDeleteFavoriteResponse, mapFavoriteResponse } from "../dto/response/index.js";

export class FavoriteService {
  constructor(private readonly favoriteRepository: FavoriteRepository) {}

  /**
   * Saves an event for the current attendee.
   * @param userId The attendee saving the event.
   * @param eventId The event being saved.
   * @returns The favorite record.
   */
  async saveEvent(userId: string, eventId: string) {
    try {
      return mapFavoriteResponse(await this.favoriteRepository.createFavorite(userId, eventId));
    } catch (error) {
      throw error;
    }
  }

  /**
   * Removes an event from the current attendee's saved list.
   * @param userId The attendee unsaving the event.
   * @param eventId The event being removed.
   * @returns The delete result.
   */
  async unsaveEvent(userId: string, eventId: string) {
    try {
      return mapDeleteFavoriteResponse(await this.favoriteRepository.deleteFavorite(userId, eventId));
    } catch (error) {
      throw error;
    }
  }

  /**
   * Lists saved events for the current attendee.
   * @param userId The attendee whose favorites are being listed.
   * @returns Saved events with event details.
   */
  async listFavorites(userId: string) {
    try {
      return (await this.favoriteRepository.listFavorites(userId)).map(mapFavoriteResponse);
    } catch (error) {
      throw error;
    }
  }
}
