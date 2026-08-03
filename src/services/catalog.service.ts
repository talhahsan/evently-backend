import { AUDIT_ENTITY_TYPES, AUDIT_LOG_ACTIONS } from "../constants/app.constant.js";
import { CatalogRepository } from "../repositories/catalog.repository.js";
import { LogService } from "./log.service.js";
import type { CategoryRequestDto, VenueRequestDto } from "../dto/request/catalog.request.js";
import { mapCategoryResponse, mapVenueResponse } from "../dto/response/index.js";

export class CatalogService {
  constructor(
    private readonly catalogRepository: CatalogRepository,
    private readonly logService: LogService
  ) {}

  /**
   * Lists public event categories.
   * @returns Category records for discovery and admin forms.
   */
  async listCategories() {
    try {
      return (await this.catalogRepository.listCategories()).map(mapCategoryResponse);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Creates a new event category and audits the platform mutation.
   * @param actorId The admin performing the category creation.
   * @param data The category payload.
   * @returns The created category record.
   */
  async createCategory(actorId: string, data: CategoryRequestDto) {
    try {
      const category = await this.catalogRepository.createCategory(data);
      await this.logService.writeAuditLog({
        actorId,
        action: AUDIT_LOG_ACTIONS.categoryCreated,
        entityType: AUDIT_ENTITY_TYPES.category,
        entityId: category.id,
        after: category
      });
      return mapCategoryResponse(category);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Lists public venues.
   * @returns Venue records for discovery and event creation forms.
   */
  async listVenues() {
    try {
      return (await this.catalogRepository.listVenues()).map(mapVenueResponse);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Creates a venue and audits the platform mutation.
   * @param actorId The admin or organizer creating the venue.
   * @param data The venue payload.
   * @returns The created venue record.
   */
  async createVenue(actorId: string, data: VenueRequestDto) {
    try {
      const venue = await this.catalogRepository.createVenue(data);
      await this.logService.writeAuditLog({
        actorId,
        action: AUDIT_LOG_ACTIONS.venueCreated,
        entityType: AUDIT_ENTITY_TYPES.venue,
        entityId: venue.id,
        after: venue
      });
      return mapVenueResponse(venue);
    } catch (error) {
      throw error;
    }
  }
}
