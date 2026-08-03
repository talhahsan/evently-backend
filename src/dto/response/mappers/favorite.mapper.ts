import type { DeleteFavoriteResponseDto, FavoriteResponseDto } from "../types/favorite.response.js";
import type { FavoriteRecord } from "./payload.types.js";
import { mapCategoryResponse, mapVenueResponse } from "./catalog.mapper.js";
import { toIsoString } from "./utils.js";

export function mapFavoriteResponse(favorite: FavoriteRecord): FavoriteResponseDto {
  return {
    id: favorite.id,
    userId: favorite.userId,
    eventId: favorite.eventId,
    createdAt: toIsoString(favorite.createdAt),
    event: {
      id: favorite.event.id,
      title: favorite.event.title,
      slug: favorite.event.slug,
      summary: favorite.event.summary,
      description: favorite.event.description,
      startAt: toIsoString(favorite.event.startAt),
      endAt: toIsoString(favorite.event.endAt),
      featured: favorite.event.featured,
      status: favorite.event.status,
      venueId: favorite.event.venueId,
      categoryId: favorite.event.categoryId,
      organizerId: favorite.event.organizerId,
      createdAt: toIsoString(favorite.event.createdAt),
      updatedAt: toIsoString(favorite.event.updatedAt),
      category: mapCategoryResponse(favorite.event.category),
      venue: mapVenueResponse(favorite.event.venue)
    }
  };
}

export function mapDeleteFavoriteResponse(result: { count: number }): DeleteFavoriteResponseDto {
  return {
    count: result.count
  };
}
