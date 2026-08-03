import type { NextFunction, Request, Response } from "express";
import { API_RESPONSES } from "../constants/app.constant.js";
import { BaseController } from "./base.controller.js";
import type { CreateBookingRequestDto } from "../dto/request/booking.request.js";
import type { CheckInRequestDto } from "../dto/request/checkin.request.js";
import { BookingService } from "../services/booking.service.js";
import { apiResponse } from "../utils/api_response.util.js";

export class BookingController extends BaseController {
  constructor(private readonly bookingService: BookingService) {
    super();
  }

  /**
   * Handles `POST /bookings` by creating a booking and updating ticket inventory.
   * @param req Express request carrying the booking payload.
   * @param res Express response used to return the created booking.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized booking-create response envelope.
   */
  async createBooking(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.bookingService.createBooking(res.locals.user!.id, req.body as CreateBookingRequestDto);
      res.status(201).json(apiResponse(API_RESPONSES.booking.created.message, API_RESPONSES.booking.created.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `GET /bookings` by returning the current attendee's bookings.
   * @param _req Express request object.
   * @param res Express response used to return booking history.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized booking-list response envelope.
   */
  async listBookings(_req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.bookingService.listBookings(res.locals.user!.id);
      res.status(200).json(apiResponse(API_RESPONSES.booking.listFetched.message, API_RESPONSES.booking.listFetched.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `GET /bookings/:id` by returning one booking detail after ownership checks.
   * @param req Express request carrying the booking ID.
   * @param res Express response used to return the booking detail.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized booking-detail response envelope.
   */
  async getBooking(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.bookingService.getBooking(res.locals.user!.id, this.getParam(req.params.id));
      res.status(200).json(apiResponse(API_RESPONSES.booking.detailFetched.message, API_RESPONSES.booking.detailFetched.code, result));
    } catch (error) {
      next(error);
    }
  }

  /**
   * Handles `POST /check-ins` by validating and recording a ticket check-in.
   * @param req Express request carrying booking and event identifiers.
   * @param res Express response used to return the check-in result.
   * @param _next Express next function included for middleware compatibility.
   * @returns A standardized check-in response envelope.
   */
  async checkIn(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.bookingService.checkIn(
        res.locals.user!.id,
        res.locals.user!.role,
        req.body as CheckInRequestDto
      );
      res.status(200).json(apiResponse(API_RESPONSES.booking.checkInCompleted.message, API_RESPONSES.booking.checkInCompleted.code, result));
    } catch (error) {
      next(error);
    }
  }
}
