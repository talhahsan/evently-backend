import { BookingStatus, PaymentStatus, Prisma } from "@prisma/client";
import { prisma } from "../config/prisma.config.js";
import type { CreateBookingRequestDto } from "../dto/request/booking.request.js";

const bookingInclude = {
  items: {
    include: {
      ticketType: true
    }
  },
  event: true
} satisfies Prisma.BookingInclude;

export class BookingRepository {
  /**
   * Loads ticket types for booking validation and inventory checks.
   * @param ticketTypeIds The ticket tier identifiers requested by the attendee.
   * @returns The matching ticket types.
   */
  async findTicketTypes(ticketTypeIds: string[]) {
    return prisma.ticketType.findMany({
      where: { id: { in: ticketTypeIds } }
    });
  }

  /**
   * Creates a booking and increments ticket sales counters atomically.
   * @param userId The attendee making the booking.
   * @param data The booking payload with ticket selections.
   * @param totalAmount The computed payment total.
   * @returns The created booking with item and event context.
   */
  async createBooking(userId: string, data: CreateBookingRequestDto, totalAmount: number) {
    return prisma.$transaction(async (tx) => {
      const booking = await tx.booking.create({
        data: {
          userId,
          eventId: data.eventId,
          bookingStatus: data.paymentStatus === PaymentStatus.PAID ? BookingStatus.CONFIRMED : BookingStatus.PENDING,
          paymentStatus: (data.paymentStatus as PaymentStatus | undefined) ?? PaymentStatus.PENDING,
          totalAmount,
          items: {
            create: data.items.map((item) => ({
              ticketTypeId: item.ticketTypeId,
              quantity: item.quantity,
              unitPrice: 0
            }))
          }
        },
        include: bookingInclude
      });

      const ticketTypes = await tx.ticketType.findMany({
        where: { id: { in: data.items.map((item) => item.ticketTypeId) } }
      });

      for (const item of data.items) {
        const ticket = ticketTypes.find((entry) => entry.id === item.ticketTypeId);
        if (!ticket) {
          continue;
        }

        await tx.bookingItem.updateMany({
          where: {
            bookingId: booking.id,
            ticketTypeId: item.ticketTypeId
          },
          data: {
            unitPrice: ticket.price
          }
        });

        await tx.ticketType.update({
          where: { id: item.ticketTypeId },
          data: {
            soldCount: {
              increment: item.quantity
            }
          }
        });
      }

      return tx.booking.findUniqueOrThrow({
        where: { id: booking.id },
        include: bookingInclude
      });
    });
  }

  /**
   * Lists all bookings for a single attendee.
   * @param userId The booking owner.
   * @returns The attendee's bookings ordered by newest first.
   */
  async listUserBookings(userId: string) {
    return prisma.booking.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: bookingInclude
    });
  }

  /**
   * Loads one booking for detail and check-in workflows.
   * @param bookingId The booking identifier.
   * @returns The booking with items and event context.
   */
  async findBookingById(bookingId: string) {
    return prisma.booking.findUnique({
      where: { id: bookingId },
      include: bookingInclude
    });
  }

  /**
   * Creates a check-in record after validation passes.
   * @param bookingId The booking being redeemed.
   * @param eventId The related event identifier.
   * @param checkedInById The organizer or admin performing the check-in.
   * @returns The stored check-in record.
   */
  async createCheckIn(bookingId: string, eventId: string, checkedInById: string) {
    return prisma.checkIn.create({
      data: {
        bookingId,
        eventId,
        checkedInById
      }
    });
  }

  /**
   * Finds an existing check-in to prevent duplicate validation.
   * @param bookingId The booking being inspected.
   * @returns The prior check-in record if it exists.
   */
  async findCheckInByBookingId(bookingId: string) {
    return prisma.checkIn.findFirst({
      where: { bookingId }
    });
  }
}
