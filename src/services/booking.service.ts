import { BookingStatus, EventStatus, PaymentStatus, Role } from "@prisma/client";
import {
  AUDIT_ENTITY_TYPES,
  AUDIT_LOG_ACTIONS,
  NOTIFICATION_MESSAGES
} from "../constants/app.constant.js";
import {
  BookingAlreadyCheckedInError,
  BookingEventMismatchError,
  BookingNotConfirmedError,
  BookingNotFoundError,
  CheckInAccessDeniedError,
  PublishedEventNotFoundError,
  TicketInventoryExceededError,
  TicketPerUserLimitExceededError,
  TicketTypeEventMismatchError,
  TicketTypeNotFoundError,
  EventNotFoundError
} from "../errors/app.error.js";
import { BookingRepository } from "../repositories/booking.repository.js";
import { EventRepository } from "../repositories/event.repository.js";
import { NotificationRepository } from "../repositories/notification.repository.js";
import type { CreateBookingRequestDto } from "../dto/request/booking.request.js";
import type { CheckInRequestDto } from "../dto/request/checkin.request.js";
import { mapBookingResponse, mapCheckInResponse } from "../dto/response/index.js";
import { LogService } from "./log.service.js";

export class BookingService {
  constructor(
    private readonly bookingRepository: BookingRepository,
    private readonly eventRepository: EventRepository,
    private readonly notificationRepository: NotificationRepository,
    private readonly logService: LogService
  ) {}

  /**
   * Creates a booking, updates ticket inventory, writes notifications, and audits the booking workflow.
   * @param userId The attendee placing the booking.
   * @param data The booking payload with ticket selections.
   * @returns The created booking record.
   */
  async createBooking(userId: string, data: CreateBookingRequestDto) {
    try {
      const event = await this.eventRepository.findEventById(data.eventId);
      if (!event || event.status !== EventStatus.PUBLISHED) {
        throw new PublishedEventNotFoundError();
      }

      const ticketTypeIds = data.items.map((item) => item.ticketTypeId);
      const ticketTypes = await this.bookingRepository.findTicketTypes(ticketTypeIds);
      let totalAmount = 0;

      for (const item of data.items) {
        const ticket = ticketTypes.find((entry) => entry.id === item.ticketTypeId);
        if (!ticket) {
          throw new TicketTypeNotFoundError();
        }

        if (ticket.eventId !== data.eventId) {
          throw new TicketTypeEventMismatchError();
        }

        if (ticket.quantity - ticket.soldCount < item.quantity) {
          throw new TicketInventoryExceededError();
        }

        if (item.quantity > ticket.perUserLimit) {
          throw new TicketPerUserLimitExceededError();
        }

        totalAmount += Number(ticket.price) * item.quantity;
      }

      const booking = await this.bookingRepository.createBooking(userId, {
        ...data,
        paymentStatus: data.paymentStatus ?? PaymentStatus.PENDING
      }, totalAmount);

      await this.notificationRepository.createNotification(
        userId,
        NOTIFICATION_MESSAGES.bookingCreatedTitle,
        NOTIFICATION_MESSAGES.bookingCreatedBody(event.title),
        { bookingId: booking.id, eventId: event.id }
      );

      await this.logService.writeAuditLog({
        actorId: userId,
        action: AUDIT_LOG_ACTIONS.bookingCreated,
        entityType: AUDIT_ENTITY_TYPES.booking,
        entityId: booking.id,
        after: booking
      });

      return mapBookingResponse(booking);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Lists the current attendee's bookings.
   * @param userId The booking owner.
   * @returns The attendee's booking history.
   */
  async listBookings(userId: string) {
    try {
      return (await this.bookingRepository.listUserBookings(userId)).map(mapBookingResponse);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Returns a single attendee booking detail after ownership checks.
   * @param userId The booking owner.
   * @param bookingId The booking being viewed.
   * @returns The booking detail payload.
   */
  async getBooking(userId: string, bookingId: string) {
    try {
      const booking = await this.bookingRepository.findBookingById(bookingId);
      if (!booking || booking.userId !== userId) {
        throw new BookingNotFoundError();
      }

      return mapBookingResponse(booking);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Validates and records an organizer/admin check-in against a confirmed booking.
   * @param actorId The organizer or admin performing the check-in.
   * @param role The actor's role for authorization.
   * @param data The booking and event identifiers being checked in.
   * @returns The stored check-in record.
   */
  async checkIn(actorId: string, role: Role, data: CheckInRequestDto) {
    try {
      const booking = await this.bookingRepository.findBookingById(data.bookingId);
      if (!booking || booking.eventId !== data.eventId) {
        throw new BookingEventMismatchError();
      }

      if (booking.bookingStatus !== BookingStatus.CONFIRMED) {
        throw new BookingNotConfirmedError();
      }

      const existingCheckIn = await this.bookingRepository.findCheckInByBookingId(data.bookingId);
      if (existingCheckIn) {
        throw new BookingAlreadyCheckedInError();
      }

      const event = await this.eventRepository.findEventById(data.eventId);
      if (!event) {
        throw new EventNotFoundError();
      }

      if (role !== Role.ADMIN && event.organizerId !== actorId) {
        throw new CheckInAccessDeniedError();
      }

      const checkIn = await this.bookingRepository.createCheckIn(data.bookingId, data.eventId, actorId);

      await this.notificationRepository.createNotification(
        booking.userId,
        NOTIFICATION_MESSAGES.checkInCompletedTitle,
        NOTIFICATION_MESSAGES.checkInCompletedBody(event.title),
        { bookingId: booking.id, eventId: event.id }
      );

      await this.logService.writeAuditLog({
        actorId,
        action: AUDIT_LOG_ACTIONS.bookingCheckedIn,
        entityType: AUDIT_ENTITY_TYPES.booking,
        entityId: booking.id,
        after: checkIn
      });

      return mapCheckInResponse(checkIn);
    } catch (error) {
      throw error;
    }
  }
}
