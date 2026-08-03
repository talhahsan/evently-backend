import { Router } from "express";
import { controllers } from "../container/index.js";
import { validateRequest } from "../middlewares/validate.middleware.js";
import { asyncHandler } from "../utils/async_handler.util.js";
import { eventIdParamSchema } from "../validators/common.validator.js";
import { createFavoriteSchema } from "../validators/favorite.validator.js";

const router = Router();

router.get("/favorites", asyncHandler((req, res, next) => controllers.favorite.listFavorites(req, res, next)));
router.post("/favorites", validateRequest({ body: createFavoriteSchema }), asyncHandler((req, res, next) => controllers.favorite.saveFavorite(req, res, next)));
router.delete("/favorites/:eventId", validateRequest({ params: eventIdParamSchema }), asyncHandler((req, res, next) => controllers.favorite.removeFavorite(req, res, next)));

export default router;
