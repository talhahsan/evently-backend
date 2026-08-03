import { AdminController } from "../controllers/admin.controller.js";
import { AuthController } from "../controllers/auth.controller.js";
import { BookingController } from "../controllers/booking.controller.js";
import { CatalogController } from "../controllers/catalog.controller.js";
import { EventController } from "../controllers/event.controller.js";
import { FavoriteController } from "../controllers/favorite.controller.js";
import { NotificationController } from "../controllers/notification.controller.js";
import { ReviewController } from "../controllers/review.controller.js";
import { UserController } from "../controllers/user.controller.js";
import { services } from "./services.js";

/**
 * Application-wide controller singletons.
 * Controllers stay thin and only receive already-wired services.
 */
export const controllers = {
  admin: new AdminController(services.admin),
  auth: new AuthController(services.auth),
  booking: new BookingController(services.booking),
  catalog: new CatalogController(services.catalog),
  event: new EventController(services.event),
  favorite: new FavoriteController(services.favorite),
  notification: new NotificationController(services.notification),
  review: new ReviewController(services.review),
  user: new UserController(services.user)
};
