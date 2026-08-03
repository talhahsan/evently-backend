import { EventCategory, Prisma, Venue } from "@prisma/client";
import { prisma } from "../config/prisma.config.js";
import type { CategoryRequestDto, VenueRequestDto } from "../dto/request/catalog.request.js";
import { BaseRepository } from "./base.repository.js";

export class CatalogRepository extends BaseRepository<
  Prisma.EventCategoryCreateArgs | Prisma.VenueCreateArgs,
  EventCategory | Venue,
  never,
  never,
  never,
  never,
  Prisma.EventCategoryFindManyArgs | Prisma.VenueFindManyArgs,
  EventCategory[] | Venue[],
  never
> {
  constructor() {
    super(prisma.eventCategory as never);
  }

  /**
   * Lists all event categories for public and admin screens.
   * @returns The full category list sorted by name.
   */
  async listCategories() {
    return prisma.eventCategory.findMany({
      orderBy: { name: "asc" }
    });
  }

  /**
   * Creates a new event category for platform admins.
   * @param data The category payload to persist.
   * @returns The stored category record.
   */
  async createCategory(data: CategoryRequestDto) {
    return prisma.eventCategory.create({ data });
  }

  /**
   * Lists all venues for public browsing and organizer workflows.
   * @returns The venue catalog sorted by newest first.
   */
  async listVenues() {
    return prisma.venue.findMany({
      orderBy: { createdAt: "desc" }
    });
  }

  /**
   * Creates a venue record for organizer or admin use.
   * @param data The venue payload to persist.
   * @returns The stored venue record.
   */
  async createVenue(data: VenueRequestDto) {
    return prisma.venue.create({ data });
  }
}
