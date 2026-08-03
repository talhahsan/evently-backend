import type {
  EventMediaResponseDto,
  EventResponseDto,
  OrganizerSummaryResponseDto,
  PaginatedEventsResponseDto,
  TicketTypeResponseDto
} from "../types/event.response.js";
import type { EventRecord } from "./payload.types.js";
import { mapCategoryResponse, mapVenueResponse } from "./catalog.mapper.js";
import { toDecimalString, toIsoString } from "./utils.js";

function mapOrganizerSummaryResponse(organizer: {
  id: string;
  fullName: string;
  email: string;
}): OrganizerSummaryResponseDto {
  return {
    id: organizer.id,
    fullName: organizer.fullName,
    email: organizer.email
  };
}

function mapEventMediaResponse(media: EventRecord["media"][number]): EventMediaResponseDto {
  return {
    id: media.id,
    eventId: media.eventId,
    url: media.url,
    altText: media.altText,
    createdAt: toIsoString(media.createdAt)
  };
}

export function mapTicketTypeResponse(ticketType: EventRecord["ticketTypes"][number]): TicketTypeResponseDto {
  return {
    id: ticketType.id,
    eventId: ticketType.eventId,
    name: ticketType.name,
    price: toDecimalString(ticketType.price),
    quantity: ticketType.quantity,
    soldCount: ticketType.soldCount,
    salesStartAt: toIsoString(ticketType.salesStartAt),
    salesEndAt: toIsoString(ticketType.salesEndAt),
    perUserLimit: ticketType.perUserLimit,
    createdAt: toIsoString(ticketType.createdAt),
    updatedAt: toIsoString(ticketType.updatedAt)
  };
}

export function mapEventResponse(event: EventRecord): EventResponseDto {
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
    organizer: mapOrganizerSummaryResponse(event.organizer),
    media: event.media.map(mapEventMediaResponse),
    ticketTypes: event.ticketTypes.map(mapTicketTypeResponse)
  };
}

export function mapPaginatedEventsResponse(payload: {
  items: EventRecord[];
  total: number;
  page: number;
  pageSize: number;
}): PaginatedEventsResponseDto {
  return {
    items: payload.items.map(mapEventResponse),
    total: payload.total,
    page: payload.page,
    pageSize: payload.pageSize
  };
}
