import { Router } from "express";
import { controllers } from "../container/index.js";
import { validateRequest } from "../middlewares/validate.middleware.js";
import { asyncHandler } from "../utils/async_handler.util.js";
import { createCategorySchema, createVenueSchema } from "../validators/catalog.validator.js";

const router = Router();

router.get("/categories", asyncHandler((req, res, next) => controllers.catalog.listCategories(req, res, next)));
router.post("/categories", validateRequest({ body: createCategorySchema }), asyncHandler((req, res, next) => controllers.catalog.createCategory(req, res, next)));
router.get("/venues", asyncHandler((req, res, next) => controllers.catalog.listVenues(req, res, next)));
router.post("/venues", validateRequest({ body: createVenueSchema }), asyncHandler((req, res, next) => controllers.catalog.createVenue(req, res, next)));

export default router;
