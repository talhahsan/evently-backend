import type { NextFunction, Request, Response } from "express";
import { API_RESPONSES } from "../constants/app.constant.js";
import { BaseController } from "./base.controller.js";
import type { CreateEventRequestDto, UpdateEventRequestDto } from "../dto/request/event.request.js";
import { EventService } from "../services/event.service.js";
import { apiResponse } from "../utils/api_response.util.js";

export class EventController extends BaseController {
  constructor(private readonly eventService: EventService) {
    super();
  }

  /**
   * Handles `POST /events` by creating an organizer-owned draft event.
   * @param req Express request carrying the event creation payload.
   * @param res Express response used to return the created event.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized create-event response envelope.
   */
  async createEvent(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.eventService.createEvent(res.locals.user!.id, req.body as CreateEventRequestDto);
      res.status(201).json(apiResponse(API_RESPONSES.event.created.message, API_RESPONSES.event.created.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `PATCH /events/:id` by updating an event after ownership checks.
   * @param req Express request carrying the update payload and event ID.
   * @param res Express response used to return the updated event.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized update-event response envelope.
   */
  async updateEvent(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.eventService.updateEvent(
        res.locals.user!.id,
        res.locals.user!.role,
        this.getParam(req.params.id),
        req.body as UpdateEventRequestDto
      );
      res.status(200).json(apiResponse(API_RESPONSES.event.updated.message, API_RESPONSES.event.updated.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `GET /events` by returning the paginated public event feed.
   * @param req Express request carrying pagination query params.
   * @param res Express response used to return the event feed.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized public event list response envelope.
   */
  async listPublicEvents(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.eventService.listPublicEvents(req.query as Record<string, unknown>);
      res.status(200).json(apiResponse(API_RESPONSES.event.listFetched.message, API_RESPONSES.event.listFetched.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `GET /events/:id` by returning a single public event detail payload.
   * @param req Express request carrying the event ID.
   * @param res Express response used to return event detail.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized event-detail response envelope.
   */
  async getEvent(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.eventService.getEventDetail(this.getParam(req.params.id));
      res.status(200).json(apiResponse(API_RESPONSES.event.detailFetched.message, API_RESPONSES.event.detailFetched.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `GET /organizer/events` by returning the current organizer's event list.
   * @param _req Express request object.
   * @param res Express response used to return organizer-owned events.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized organizer-event response envelope.
   */
  async listOrganizerEvents(_req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.eventService.listOrganizerEvents(res.locals.user!.id);
      res.status(200).json(apiResponse(API_RESPONSES.event.organizerFetched.message, API_RESPONSES.event.organizerFetched.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `PATCH /events/:id/publish` by publishing an event.
   * @param req Express request carrying the event ID.
   * @param res Express response used to return the published event.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized publish-event response envelope.
   */
  async publishEvent(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.eventService.publishEvent(
        res.locals.user!.id,
        res.locals.user!.role,
        this.getParam(req.params.id)
      );
      res.status(200).json(apiResponse(API_RESPONSES.event.published.message, API_RESPONSES.event.published.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `PATCH /events/:id/unpublish` by moving an event back to draft.
   * @param req Express request carrying the event ID.
   * @param res Express response used to return the updated event.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized unpublish-event response envelope.
   */
  async unpublishEvent(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.eventService.unpublishEvent(
        res.locals.user!.id,
        res.locals.user!.role,
        this.getParam(req.params.id)
      );
      res.status(200).json(apiResponse(API_RESPONSES.event.unpublished.message, API_RESPONSES.event.unpublished.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `GET /events/featured` by returning landing-page featured events.
   * @param _req Express request object.
   * @param res Express response used to return featured events.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized featured-event response envelope.
   */
  async listFeaturedEvents(_req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.eventService.listFeaturedEvents();
      res.status(200).json(apiResponse(API_RESPONSES.event.featuredFetched.message, API_RESPONSES.event.featuredFetched.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `GET /events/upcoming` by returning upcoming published events.
   * @param _req Express request object.
   * @param res Express response used to return upcoming events.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized upcoming-event response envelope.
   */
  async listUpcomingEvents(_req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.eventService.listUpcomingEvents();
      res.status(200).json(apiResponse(API_RESPONSES.event.upcomingFetched.message, API_RESPONSES.event.upcomingFetched.code, result));
    } catch (error) {
      next(error);
    }
  }
}
