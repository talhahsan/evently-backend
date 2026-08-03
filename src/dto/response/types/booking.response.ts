import type { BookingStatus, EventStatus, PaymentStatus } from "@prisma/client";
import type { TicketTypeResponseDto } from "./event.response.js";

export interface BookingEventResponseDto {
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
}

export interface BookingItemResponseDto {
  id: string;
  bookingId: string;
  ticketTypeId: string;
  quantity: number;
  unitPrice: string;
  ticketType: TicketTypeResponseDto;
}

export interface BookingResponseDto {
  id: string;
  userId: string;
  eventId: string;
  bookingStatus: BookingStatus;
  paymentStatus: PaymentStatus;
  totalAmount: string;
  createdAt: string;
  updatedAt: string;
  items: BookingItemResponseDto[];
  event: BookingEventResponseDto;
}

export interface CheckInResponseDto {
  id: string;
  bookingId: string;
  eventId: string;
  checkedInById: string;
  checkedAt: string;
}
