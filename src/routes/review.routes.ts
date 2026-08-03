import { Router } from "express";
import { controllers } from "../container/index.js";
import { validateRequest } from "../middlewares/validate.middleware.js";
import { asyncHandler } from "../utils/async_handler.util.js";
import { createReviewSchema } from "../validators/review.validator.js";

const router = Router();

router.post("/reviews", validateRequest({ body: createReviewSchema }), asyncHandler((req, res, next) => controllers.review.createReview(req, res, next)));

export default router;
