import { AdminRepository } from "../repositories/admin.repository.js";
import { AuthRepository } from "../repositories/auth.repository.js";
import { BookingRepository } from "../repositories/booking.repository.js";
import { CatalogRepository } from "../repositories/catalog.repository.js";
import { EventRepository } from "../repositories/event.repository.js";
import { FavoriteRepository } from "../repositories/favorite.repository.js";
import { LogRepository } from "../repositories/log.repository.js";
import { NotificationRepository } from "../repositories/notification.repository.js";
import { ReviewRepository } from "../repositories/review.repository.js";
import { UserRepository } from "../repositories/user.repository.js";

/**
 * Application-wide repository singletons.
 * This keeps low-level persistence wiring out of services and routes.
 */
export const repositories = {
  admin: new AdminRepository(),
  auth: new AuthRepository(),
  booking: new BookingRepository(),
  catalog: new CatalogRepository(),
  event: new EventRepository(),
  favorite: new FavoriteRepository(),
  log: new LogRepository(),
  notification: new NotificationRepository(),
  review: new ReviewRepository(),
  user: new UserRepository()
};
