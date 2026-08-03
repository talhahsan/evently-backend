import type { EventStatus } from "@prisma/client";
import type { CategoryResponseDto, VenueResponseDto } from "./catalog.response.js";

export interface OrganizerSummaryResponseDto {
  id: string;
  fullName: string;
  email: string;
}

export interface EventMediaResponseDto {
  id: string;
  eventId: string;
  url: string;
  altText: string | null;
  createdAt: string;
}

export interface TicketTypeResponseDto {
  id: string;
  eventId: string;
  name: string;
  price: string;
  quantity: number;
  soldCount: number;
  salesStartAt: string;
  salesEndAt: string;
  perUserLimit: number;
  createdAt: string;
  updatedAt: string;
}

export interface EventResponseDto {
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
  media: EventMediaResponseDto[];
  ticketTypes: TicketTypeResponseDto[];
}

export interface PaginatedEventsResponseDto {
  items: EventResponseDto[];
  total: number;
  page: number;
  pageSize: number;
}
