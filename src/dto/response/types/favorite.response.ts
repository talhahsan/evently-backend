import type { EventStatus } from "@prisma/client";
import type { CategoryResponseDto, VenueResponseDto } from "./catalog.response.js";

export interface FavoriteEventResponseDto {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  startAt: string;
  endAt: string;
  featured: boolean;
  status: EventStatus;
  venueId: string;
  categoryId: string;
  organizerId: string;
  createdAt: string;
  updatedAt: string;
  category: CategoryResponseDto;
  venue: VenueResponseDto;
}

export interface FavoriteResponseDto {
  id: string;
  userId: string;
  eventId: string;
  createdAt: string;
  event: FavoriteEventResponseDto;
}

export interface DeleteFavoriteResponseDto {
  count: number;
}
