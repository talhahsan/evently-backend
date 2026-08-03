import { Router } from "express";
import { controllers } from "../container/index.js";
import { validateRequest } from "../middlewares/validate.middleware.js";
import { loginSchema, refreshTokenSchema } from "../validators/auth.validator.js";
import { asyncHandler } from "../utils/async_handler.util.js";

const router = Router();

router.post("/login", validateRequest({ body: loginSchema }), asyncHandler((req, res, next) => controllers.auth.login(req, res, next)));
router.post("/refresh", validateRequest({ body: refreshTokenSchema }), asyncHandler((req, res, next) => controllers.auth.refresh(req, res, next)));
router.post("/logout", asyncHandler((req, res, next) => controllers.auth.logout(req, res, next)));

export default router;
