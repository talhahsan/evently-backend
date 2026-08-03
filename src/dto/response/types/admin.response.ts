import type { Role, EventStatus } from "@prisma/client";
import type { OrganizerProfileResponseDto } from "./user.response.js";
import type { CategoryResponseDto, VenueResponseDto } from "./catalog.response.js";
import type { OrganizerSummaryResponseDto } from "./event.response.js";

export interface AdminUserResponseDto {
  id: string;
  email: string;
  fullName: string;
  avatarUrl: string | null;
  role: Role;
  organizerEnabled: boolean;
  createdAt: string;
  updatedAt: string;
  organizerProfile: OrganizerProfileResponseDto | null;
}

export interface AdminEventResponseDto {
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
  organizer: OrganizerSummaryResponseDto;
}
