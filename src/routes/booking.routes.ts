import { Router } from "express";
import { controllers } from "../container/index.js";
import { validateRequest } from "../middlewares/validate.middleware.js";
import { asyncHandler } from "../utils/async_handler.util.js";
import { createBookingSchema, createCheckInSchema } from "../validators/booking.validator.js";
import { uuidParamSchema } from "../validators/common.validator.js";

const router = Router();

router.post("/bookings", validateRequest({ body: createBookingSchema }), asyncHandler((req, res, next) => controllers.booking.createBooking(req, res, next)));
router.get("/bookings", asyncHandler((req, res, next) => controllers.booking.listBookings(req, res, next)));
router.get("/bookings/:id", validateRequest({ params: uuidParamSchema }), asyncHandler((req, res, next) => controllers.booking.getBooking(req, res, next)));
router.post("/check-ins", validateRequest({ body: createCheckInSchema }), asyncHandler((req, res, next) => controllers.booking.checkIn(req, res, next)));

export default router;
