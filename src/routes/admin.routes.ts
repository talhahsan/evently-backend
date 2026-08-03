import { Router } from "express";
import { controllers } from "../container/index.js";
import { asyncHandler } from "../utils/async_handler.util.js";

const router = Router();

router.get("/admin/users", asyncHandler((req, res, next) => controllers.admin.listUsers(req, res, next)));
router.get("/admin/events", asyncHandler((req, res, next) => controllers.admin.listEvents(req, res, next)));

export default router;
