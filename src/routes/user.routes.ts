import { Router } from "express";
import { controllers } from "../container/index.js";
import { validateRequest } from "../middlewares/validate.middleware.js";
import { asyncHandler } from "../utils/async_handler.util.js";
import { updateProfileSchema } from "../validators/user.validator.js";

const router = Router();

router.get("/me", asyncHandler((req, res, next) => controllers.user.getMe(req, res, next)));
router.patch("/me", validateRequest({ body: updateProfileSchema }), asyncHandler((req, res, next) => controllers.user.updateMe(req, res, next)));
router.get(
  "/me/notifications",
  asyncHandler((req, res, next) => controllers.notification.listNotifications(req, res, next))
);

export default router;
