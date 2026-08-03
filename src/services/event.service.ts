import { EventStatus, Role } from "@prisma/client";
import redis from "../config/redis.config.js";
import { AUDIT_ENTITY_TYPES, AUDIT_LOG_ACTIONS, REQUEST_CONTEXT } from "../constants/app.constant.js";
import {
  EventNotFoundError,
  OrganizerEventAccessDeniedError
} from "../errors/app.error.js";
import { EventRepository } from "../repositories/event.repository.js";
import type { CreateEventRequestDto, UpdateEventRequestDto } from "../dto/request/event.request.js";
import { mapEventResponse, mapPaginatedEventsResponse } from "../dto/response/index.js";
import { getPagination } from "../utils/pagination.util.js";
import { LogService } from "./log.service.js";

export class EventService {
  constructor(
    private readonly eventRepository: EventRepository,
    private readonly logService: LogService
  ) {}

  /**
   * Creates a draft event for an organizer and audits the creation.
   * @param organizerId The organizer who owns the new event.
   * @param data The event creation payload.
   * @returns The created event record with display relations.
   */
  async createEvent(organizerId: string, data: CreateEventRequestDto) {
    try {
      const event = await this.eventRepository.createEvent(organizerId, data);
      await this.logService.writeAuditLog({
        actorId: organizerId,
        action: AUDIT_LOG_ACTIONS.eventCreated,
        entityType: AUDIT_ENTITY_TYPES.event,
        entityId: event.id,
        after: event
      });
      return mapEventResponse(event);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Updates an event after organizer ownership or admin rights are validated.
   * @param actorId The user making the change.
   * @param role The actor's role used for authorization.
   * @param eventId The event being modified.
   * @param data The partial event update payload.
   * @returns The updated event record.
   */
  async updateEvent(actorId: string, role: Role, eventId: string, data: UpdateEventRequestDto) {
    try {
      const before = await this.requireOwnedEvent(actorId, role, eventId);
      const after = await this.eventRepository.updateEvent(eventId, data);
      await this.clearCache(eventId);
      await this.logService.writeAuditLog({
        actorId,
        action: AUDIT_LOG_ACTIONS.eventUpdated,
        entityType: AUDIT_ENTITY_TYPES.event,
        entityId: eventId,
        before,
        after
      });
      return mapEventResponse(after);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Returns a paginated public event list, using Redis for short-lived read caching.
   * @param query The raw query string map from Express.
   * @returns The paginated event payload.
   */
  async listPublicEvents(query: Record<string, unknown>) {
    try {
      const pagination = getPagination(query);
      const cacheKey = `events:public:${pagination.page}:${pagination.pageSize}`;
      const cached = await redis.get(cacheKey);
      if (cached) {
        return JSON.parse(cached);
      }

      const result = await this.eventRepository.listEvents(
        pagination.skip,
        pagination.take,
        EventStatus.PUBLISHED
      );

      const response = mapPaginatedEventsResponse({
        items: result.items,
        total: result.total,
        page: pagination.page,
        pageSize: pagination.pageSize
      });

      await redis.set(cacheKey, JSON.stringify(response), REQUEST_CONTEXT.cacheTtlStrategy, 60);
      return response;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Returns a single public event detail payload with short-lived caching.
   * @param eventId The requested event identifier.
   * @returns The event detail record.
   */
  async getEventDetail(eventId: string) {
    try {
      const cacheKey = `events:detail:${eventId}`;
      const cached = await redis.get(cacheKey);
      if (cached) {
        return JSON.parse(cached);
      }

      const event = await this.eventRepository.findEventById(eventId);
      if (!event) {
        throw new EventNotFoundError();
      }

      await redis.set(cacheKey, JSON.stringify(event), REQUEST_CONTEXT.cacheTtlStrategy, 60);
      return mapEventResponse(event);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Lists organizer-owned events for dashboard use.
   * @param organizerId The organizer whose events should be returned.
   * @returns The organizer's event list.
   */
  async listOrganizerEvents(organizerId: string) {
    try {
      return (await this.eventRepository.listOrganizerEvents(organizerId)).map(mapEventResponse);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Publishes an event after ownership checks pass.
   * @param actorId The organizer or admin publishing the event.
   * @param role The actor's role.
   * @param eventId The event being published.
   * @returns The published event record.
   */
  async publishEvent(actorId: string, role: Role, eventId: string) {
    try {
      return await this.changeStatus(actorId, role, eventId, EventStatus.PUBLISHED, AUDIT_LOG_ACTIONS.eventPublished);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Returns a published event back to draft after ownership checks pass.
   * @param actorId The organizer or admin unpublishing the event.
   * @param role The actor's role.
   * @param eventId The event being unpublished.
   * @returns The draft event record.
   */
  async unpublishEvent(actorId: string, role: Role, eventId: string) {
    try {
      return await this.changeStatus(actorId, role, eventId, EventStatus.DRAFT, AUDIT_LOG_ACTIONS.eventUnpublished);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Returns featured public events for landing pages.
   * @returns Featured published events.
   */
  async listFeaturedEvents() {
    try {
      return (await this.eventRepository.listFeaturedEvents()).map(mapEventResponse);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Returns upcoming public events for discovery screens.
   * @returns Upcoming published events.
   */
  async listUpcomingEvents() {
    try {
      return (await this.eventRepository.listUpcomingEvents()).map(mapEventResponse);
    } catch (error) {
      throw error;
    }
  }

  private async changeStatus(actorId: string, role: Role, eventId: string, status: EventStatus, action: string) {
    try {
      const before = await this.requireOwnedEvent(actorId, role, eventId);
      const after = await this.eventRepository.updateStatus(eventId, status);
      await this.clearCache(eventId);
      await this.logService.writeAuditLog({
        actorId,
        action,
        entityType: AUDIT_ENTITY_TYPES.event,
        entityId: eventId,
        before,
        after
      });
      return mapEventResponse(after);
    } catch (error) {
      throw error;
    }
  }

  private async requireOwnedEvent(actorId: string, role: Role, eventId: string) {
    try {
      const event = await this.eventRepository.findEventForMutation(eventId);
      if (!event) {
        throw new EventNotFoundError();
      }

      if (role !== Role.ADMIN && event.organizerId !== actorId) {
        throw new OrganizerEventAccessDeniedError();
      }

      return event;
    } catch (error) {
      throw error;
    }
  }

  private async clearCache(eventId: string) {
    try {
      await redis.del(`events:detail:${eventId}`);
    } catch (error) {
      throw error;
    }
  }
}
