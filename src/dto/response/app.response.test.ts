import { describe, expect, it } from "vitest";
import { mapAdminUserResponse, mapBookingResponse } from "./index.js";

describe("response mappers", () => {
  it("removes admin-only internal fields from user responses", () => {
    const result = mapAdminUserResponse({
      id: "user-1",
      email: "admin@example.com",
      passwordHash: "should-not-leak",
      fullName: "Admin User",
      avatarUrl: null,
      role: "ADMIN",
      organizerEnabled: true,
      createdAt: new Date("2026-08-03T00:00:00.000Z"),
      updatedAt: new Date("2026-08-03T01:00:00.000Z"),
      organizerProfile: null
    } as never);

    expect(result).toEqual({
      id: "user-1",
      email: "admin@example.com",
      fullName: "Admin User",
      avatarUrl: null,
      role: "ADMIN",
      organizerEnabled: true,
      createdAt: "2026-08-03T00:00:00.000Z",
      updatedAt: "2026-08-03T01:00:00.000Z",
      organizerProfile: null
    });
    expect("passwordHash" in result).toBe(false);
  });

  it("serializes booking money and dates into API-safe primitives", () => {
    const result = mapBookingResponse({
      id: "booking-1",
      userId: "user-1",
      eventId: "event-1",
      bookingStatus: "CONFIRMED",
      paymentStatus: "PAID",
      totalAmount: { toString: () => "125.00" },
      createdAt: new Date("2026-08-03T00:00:00.000Z"),
      updatedAt: new Date("2026-08-03T01:00:00.000Z"),
      event: {
        id: "event-1",
        title: "Launch Night",
        slug: "launch-night",
        summary: "Short summary",
        description: "Long description",
        startAt: new Date("2026-08-10T18:00:00.000Z"),
        endAt: new Date("2026-08-10T20:00:00.000Z"),
        featured: true,
        status: "PUBLISHED",
        venueId: "venue-1",
        categoryId: "category-1",
        organizerId: "organizer-1",
        createdAt: new Date("2026-08-01T00:00:00.000Z"),
        updatedAt: new Date("2026-08-02T00:00:00.000Z")
      },
      items: [
        {
          id: "item-1",
          bookingId: "booking-1",
          ticketTypeId: "ticket-1",
          quantity: 2,
          unitPrice: { toString: () => "62.50" },
          ticketType: {
            id: "ticket-1",
            eventId: "event-1",
            name: "General Admission",
            price: { toString: () => "62.50" },
            quantity: 50,
            soldCount: 10,
            salesStartAt: new Date("2026-08-01T00:00:00.000Z"),
            salesEndAt: new Date("2026-08-09T23:59:59.000Z"),
            perUserLimit: 4,
            createdAt: new Date("2026-08-01T00:00:00.000Z"),
            updatedAt: new Date("2026-08-01T00:00:00.000Z")
          }
        }
      ]
    } as never);

    expect(result.totalAmount).toBe("125.00");
    expect(result.createdAt).toBe("2026-08-03T00:00:00.000Z");
    expect(result.items[0]?.unitPrice).toBe("62.50");
    expect(result.items[0]?.ticketType.price).toBe("62.50");
    expect(result.event.startAt).toBe("2026-08-10T18:00:00.000Z");
  });
});
