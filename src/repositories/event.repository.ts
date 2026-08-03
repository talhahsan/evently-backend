import { Event, EventStatus, Prisma } from "@prisma/client";
import { prisma } from "../config/prisma.config.js";
import type { CreateEventRequestDto, UpdateEventRequestDto } from "../dto/request/event.request.js";
import { BaseRepository } from "./base.repository.js";

const eventInclude = {
  category: true,
  venue: true,
  organizer: {
    select: {
      id: true,
      fullName: true,
      email: true
    }
  },
  media: true,
  ticketTypes: true
} satisfies Prisma.EventInclude;

export class EventRepository extends BaseRepository<
  Prisma.EventCreateArgs,
  Event,
  Prisma.EventUpdateArgs,
  Event,
  Prisma.EventFindUniqueArgs,
  Event | null,
  Prisma.EventFindManyArgs,
  Event[],
  Prisma.EventDeleteArgs
> {
  constructor() {
    super(prisma.event);
  }

  /**
   * Creates an event with its media and ticket tiers.
   * @param organizerId The organizer who owns the event.
   * @param data The create payload from the controller layer.
   * @returns The created event with related display data.
   */
  async createEvent(organizerId: string, data: CreateEventRequestDto) {
    return prisma.event.create({
      data: {
        title: data.title,
        slug: data.slug,
        summary: data.summary,
        description: data.description,
        startAt: new Date(data.startAt),
        endAt: new Date(data.endAt),
        featured: data.featured ?? false,
        venueId: data.venueId,
        categoryId: data.categoryId,
        organizerId,
        media: data.media?.length
          ? {
              create: data.media
            }
          : undefined,
        ticketTypes: {
          create: data.ticketTypes.map((ticket) => ({
            ...ticket,
            price: ticket.price,
            salesStartAt: new Date(ticket.salesStartAt),
            salesEndAt: new Date(ticket.salesEndAt)
          }))
        }
      },
      include: eventInclude
    });
  }

  /**
   * Updates an event's editable organizer fields.
   * @param eventId The event being modified.
   * @param data The partial update payload.
   * @returns The updated event with related display data.
   */
  async updateEvent(eventId: string, data: UpdateEventRequestDto) {
    return prisma.event.update({
      where: { id: eventId },
      data: {
        title: data.title,
        slug: data.slug,
        summary: data.summary,
        description: data.description,
        startAt: data.startAt ? new Date(data.startAt) : undefined,
        endAt: data.endAt ? new Date(data.endAt) : undefined,
        featured: data.featured,
        categoryId: data.categoryId,
        venueId: data.venueId
      },
      include: eventInclude
    });
  }

  /**
   * Loads an event for detail screens, booking checks, and owner authorization.
   * @param eventId The target event identifier.
   * @returns The event with organizer, media, and ticket relationships.
   */
  async findEventById(eventId: string) {
    return prisma.event.findUnique({
      where: { id: eventId },
      include: eventInclude
    });
  }

  /**
   * Loads an event by slug or direct ID-facing detail path logic.
   * @param eventId The event identifier received from the route.
   * @returns The event if it exists.
   */
  async findEventForMutation(eventId: string) {
    return prisma.event.findUnique({
      where: { id: eventId },
      include: {
        media: true,
        ticketTypes: true
      }
    });
  }

  /**
   * Lists public events using a shared pagination pattern.
   * @param skip The database offset for pagination.
   * @param take The page size for pagination.
   * @param status Optional status filter for public/admin usage.
   * @returns The paginated event records and total count.
   */
  async listEvents(skip: number, take: number, status: EventStatus | undefined) {
    const where = status ? { status } : undefined;
    const [items, total] = await prisma.$transaction([
      prisma.event.findMany({
        where,
        skip,
        take,
        orderBy: { startAt: "asc" },
        include: eventInclude
      }),
      prisma.event.count({ where })
    ]);

    return { items, total };
  }

  /**
   * Lists organizer-owned events for back-office screens.
   * @param organizerId The organizer whose events should be returned.
   * @returns The organizer's events ordered by newest first.
   */
  async listOrganizerEvents(organizerId: string) {
    return prisma.event.findMany({
      where: { organizerId },
      orderBy: { createdAt: "desc" },
      include: eventInclude
    });
  }

  /**
   * Updates an event status for publish, unpublish, and moderation flows.
   * @param eventId The event being transitioned.
   * @param status The new lifecycle status.
   * @returns The updated event record.
   */
  async updateStatus(eventId: string, status: EventStatus) {
    return prisma.event.update({
      where: { id: eventId },
      data: { status },
      include: eventInclude
    });
  }

  /**
   * Lists featured upcoming events for the landing experience.
   * @returns The featured published events ordered by start date.
   */
  async listFeaturedEvents() {
    return prisma.event.findMany({
      where: {
        featured: true,
        status: EventStatus.PUBLISHED,
        startAt: {
          gte: new Date()
        }
      },
      orderBy: { startAt: "asc" },
      take: 6,
      include: eventInclude
    });
  }

  /**
   * Lists published upcoming events for the public discovery experience.
   * @returns The upcoming published events ordered by start date.
   */
  async listUpcomingEvents() {
    return prisma.event.findMany({
      where: {
        status: EventStatus.PUBLISHED,
        startAt: {
          gte: new Date()
        }
      },
      orderBy: { startAt: "asc" },
      take: 10,
      include: eventInclude
    });
  }
}
