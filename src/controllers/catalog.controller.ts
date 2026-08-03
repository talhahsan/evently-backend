import type { NextFunction, Request, Response } from "express";
import { API_RESPONSES } from "../constants/app.constant.js";
import type { CategoryRequestDto, VenueRequestDto } from "../dto/request/catalog.request.js";
import { CatalogService } from "../services/catalog.service.js";
import { apiResponse } from "../utils/api_response.util.js";

export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  /**
   * Handles `GET /categories` by returning the public event category catalog.
   * @param _req Express request object.
   * @param res Express response used to return category data.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized category list response envelope.
   */
  async listCategories(_req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.catalogService.listCategories();
      res.status(200).json(apiResponse(API_RESPONSES.catalog.categoriesFetched.message, API_RESPONSES.catalog.categoriesFetched.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `POST /categories` by creating a new category.
   * @param req Express request carrying the category payload.
   * @param res Express response used to return the created category.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized create-category response envelope.
   */
  async createCategory(req: Request<unknown, unknown, CategoryRequestDto>, res: Response, next: NextFunction) {
    try {
      const result = await this.catalogService.createCategory(res.locals.user!.id, req.body);
      res.status(201).json(apiResponse(API_RESPONSES.catalog.categoryCreated.message, API_RESPONSES.catalog.categoryCreated.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `GET /venues` by returning the public venue catalog.
   * @param _req Express request object.
   * @param res Express response used to return venue data.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized venue list response envelope.
   */
  async listVenues(_req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.catalogService.listVenues();
      res.status(200).json(apiResponse(API_RESPONSES.catalog.venuesFetched.message, API_RESPONSES.catalog.venuesFetched.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `POST /venues` by creating a new venue.
   * @param req Express request carrying the venue payload.
   * @param res Express response used to return the created venue.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized create-venue response envelope.
   */
  async createVenue(req: Request<unknown, unknown, VenueRequestDto>, res: Response, next: NextFunction) {
    try {
      const result = await this.catalogService.createVenue(res.locals.user!.id, req.body);
      res.status(201).json(apiResponse(API_RESPONSES.catalog.venueCreated.message, API_RESPONSES.catalog.venueCreated.code, result));
    } catch (error) {
      next(error);
    }
  }
}
