import type { CategoryResponseDto, VenueResponseDto } from "../types/catalog.response.js";
import type { CategoryRecord, VenueRecord } from "./payload.types.js";
import { toIsoString } from "./utils.js";

export function mapCategoryResponse(category: CategoryRecord): CategoryResponseDto {
  return {
    id: category.id,
    name: category.name,
    description: category.description,
    createdAt: toIsoString(category.createdAt),
    updatedAt: toIsoString(category.updatedAt)
  };
}

export function mapVenueResponse(venue: VenueRecord): VenueResponseDto {
  return {
    id: venue.id,
    name: venue.name,
    address: venue.address,
    city: venue.city,
    country: venue.country,
    capacity: venue.capacity,
    createdAt: toIsoString(venue.createdAt),
    updatedAt: toIsoString(venue.updatedAt)
  };
}
