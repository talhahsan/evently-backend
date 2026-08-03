import type { AdminEventResponseDto, AdminUserResponseDto } from "../types/admin.response.js";
import type { AdminEventRecord, AdminUserRecord } from "./payload.types.js";
import { mapCategoryResponse, mapVenueResponse } from "./catalog.mapper.js";
import { mapOrganizerProfileResponse } from "./user.mapper.js";
import { toIsoString } from "./utils.js";

function mapAdminOrganizerSummaryResponse(organizer: {
  id: string;
  fullName: string;
  email: string;
}): AdminEventResponseDto["organizer"] {
  return {
    id: organizer.id,
    fullName: organizer.fullName,
    email: organizer.email
  };
}

export function mapAdminUserResponse(user: AdminUserRecord): AdminUserResponseDto {
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    avatarUrl: user.avatarUrl,
    role: user.role,
    organizerEnabled: user.organizerEnabled,
    createdAt: toIsoString(user.createdAt),
    updatedAt: toIsoString(user.updatedAt),
    organizerProfile: user.organizerProfile ? mapOrganizerProfileResponse(user.organizerProfile) : null
  };
}

export function mapAdminEventResponse(event: AdminEventRecord): AdminEventResponseDto {
  return {
    id: event.id,
    title: event.title,
    slug: event.slug,
    summary: event.summary,
    description: event.description,
    startAt: toIsoString(event.startAt),
    endAt: toIsoString(event.endAt),
    featured: event.featured,
    status: event.status,
    venueId: event.venueId,
    categoryId: event.categoryId,
    organizerId: event.organizerId,
    createdAt: toIsoString(event.createdAt),
    updatedAt: toIsoString(event.updatedAt),
    category: mapCategoryResponse(event.category),
    venue: mapVenueResponse(event.venue),
    organizer: mapAdminOrganizerSummaryResponse(event.organizer)
  };
}
