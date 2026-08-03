import type {
  BookingEventResponseDto,
  BookingItemResponseDto,
  BookingResponseDto,
  CheckInResponseDto
} from "../types/booking.response.js";
import type { BookingRecord, CheckInRecord } from "./payload.types.js";
import { mapTicketTypeResponse } from "./event.mapper.js";
import { toDecimalString, toIsoString } from "./utils.js";

function mapBookingEventResponse(event: BookingRecord["event"]): BookingEventResponseDto {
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
    updatedAt: toIsoString(event.updatedAt)
  };
}

function mapBookingItemResponse(item: BookingRecord["items"][number]): BookingItemResponseDto {
  return {
    id: item.id,
    bookingId: item.bookingId,
    ticketTypeId: item.ticketTypeId,
    quantity: item.quantity,
    unitPrice: toDecimalString(item.unitPrice),
    ticketType: mapTicketTypeResponse(item.ticketType)
  };
}

export function mapBookingResponse(booking: BookingRecord): BookingResponseDto {
  return {
    id: booking.id,
    userId: booking.userId,
    eventId: booking.eventId,
    bookingStatus: booking.bookingStatus,
    paymentStatus: booking.paymentStatus,
    totalAmount: toDecimalString(booking.totalAmount),
    createdAt: toIsoString(booking.createdAt),
    updatedAt: toIsoString(booking.updatedAt),
    items: booking.items.map(mapBookingItemResponse),
    event: mapBookingEventResponse(booking.event)
  };
}

export function mapCheckInResponse(checkIn: CheckInRecord): CheckInResponseDto {
  return {
    id: checkIn.id,
    bookingId: checkIn.bookingId,
    eventId: checkIn.eventId,
    checkedInById: checkIn.checkedInById,
    checkedAt: toIsoString(checkIn.checkedAt)
  };
}
