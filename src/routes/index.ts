import { Router } from "express";
import authRoutes from "./auth.routes.js";
import userRoutes from "./user.routes.js";
import catalogRoutes from "./catalog.routes.js";
import eventRoutes from "./event.routes.js";
import bookingRoutes from "./booking.routes.js";
import favoriteRoutes from "./favorite.routes.js";
import reviewRoutes from "./review.routes.js";
import adminRoutes from "./admin.routes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use(userRoutes);
router.use(catalogRoutes);
router.use(eventRoutes);
router.use(bookingRoutes);
router.use(favoriteRoutes);
router.use(reviewRoutes);
router.use(adminRoutes);

export default router;
