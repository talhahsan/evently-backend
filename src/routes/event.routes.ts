import { Router } from "express";
import { controllers } from "../container/index.js";
import { validateRequest } from "../middlewares/validate.middleware.js";
import { asyncHandler } from "../utils/async_handler.util.js";
import { uuidParamSchema, paginationQuerySchema } from "../validators/common.validator.js";
import { createEventSchema, updateEventSchema } from "../validators/event.validator.js";

const router = Router();

router.get("/events/featured", asyncHandler((req, res, next) => controllers.event.listFeaturedEvents(req, res, next)));
router.get("/events/upcoming", asyncHandler((req, res, next) => controllers.event.listUpcomingEvents(req, res, next)));
router.get("/events", validateRequest({ query: paginationQuerySchema }), asyncHandler((req, res, next) => controllers.event.listPublicEvents(req, res, next)));
router.get("/events/:id", validateRequest({ params: uuidParamSchema }), asyncHandler((req, res, next) => controllers.event.getEvent(req, res, next)));
router.post("/events", validateRequest({ body: createEventSchema }), asyncHandler((req, res, next) => controllers.event.createEvent(req, res, next)));
router.patch("/events/:id", validateRequest({ params: uuidParamSchema, body: updateEventSchema }), asyncHandler((req, res, next) => controllers.event.updateEvent(req, res, next)));
router.patch("/events/:id/publish", validateRequest({ params: uuidParamSchema }), asyncHandler((req, res, next) => controllers.event.publishEvent(req, res, next)));
router.patch("/events/:id/unpublish", validateRequest({ params: uuidParamSchema }), asyncHandler((req, res, next) => controllers.event.unpublishEvent(req, res, next)));
router.get("/organizer/events", asyncHandler((req, res, next) => controllers.event.listOrganizerEvents(req, res, next)));

export default router;
