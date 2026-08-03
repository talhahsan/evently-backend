import { AdminService } from "../services/admin.service.js";
import { AuthService } from "../services/auth.service.js";
import { BookingService } from "../services/booking.service.js";
import { CatalogService } from "../services/catalog.service.js";
import { EventService } from "../services/event.service.js";
import { FavoriteService } from "../services/favorite.service.js";
import { LogService } from "../services/log.service.js";
import { NotificationService } from "../services/notification.service.js";
import { ReviewService } from "../services/review.service.js";
import { UserService } from "../services/user.service.js";
import { repositories } from "./repositories.js";

const logService = new LogService(repositories.log);

/**
 * Application-wide service singletons.
 * Shared dependencies are injected once here and reused downstream.
 */
export const services = {
  log: logService,
  admin: new AdminService(repositories.admin),
  auth: new AuthService(repositories.auth),
  catalog: new CatalogService(repositories.catalog, logService),
  event: new EventService(repositories.event, logService),
  booking: new BookingService(
    repositories.booking,
    repositories.event,
    repositories.notification,
    logService
  ),
  favorite: new FavoriteService(repositories.favorite),
  notification: new NotificationService(repositories.notification),
  review: new ReviewService(repositories.review),
  user: new UserService(repositories.user, logService)
};
