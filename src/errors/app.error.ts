const ERROR_DEFINITIONS = {
  internal: { message: "Internal server error", code: "INTERNAL_ERROR" },
  badRequest: { message: "Bad request", code: "BAD_REQUEST" },
  unauthorized: { message: "Unauthorized", code: "UNAUTHORIZED" },
  forbidden: { message: "Forbidden", code: "FORBIDDEN" },
  notFound: { message: "Not found", code: "NOT_FOUND" },
  conflict: { message: "Conflict", code: "CONFLICT" },
  validation: { message: "Request validation failed", code: "VALIDATION_ERROR" },
  invalidCredentials: { message: "Invalid credentials", code: "INVALID_CREDENTIALS" },
  invalidRefreshToken: { message: "Refresh token is invalid", code: "INVALID_REFRESH_TOKEN" },
  invalidAccessToken: { message: "Invalid or expired token", code: "INVALID_ACCESS_TOKEN" },
  currentUserNotFound: { message: "User no longer exists", code: "CURRENT_USER_NOT_FOUND" },
  accessDenied: { message: "Access denied", code: "ACCESS_DENIED" },
  eventNotFound: { message: "Event not found", code: "EVENT_NOT_FOUND" },
  publishedEventNotFound: { message: "Published event not found", code: "PUBLISHED_EVENT_NOT_FOUND" },
  organizerEventAccessDenied: { message: "You can only manage your own events", code: "ORGANIZER_EVENT_ACCESS_DENIED" },
  ticketTypeNotFound: { message: "Ticket type not found", code: "TICKET_TYPE_NOT_FOUND" },
  ticketTypeEventMismatch: { message: "Ticket type does not belong to the event", code: "TICKET_TYPE_EVENT_MISMATCH" },
  ticketInventoryExceeded: { message: "Requested ticket quantity exceeds remaining inventory", code: "TICKET_INVENTORY_EXCEEDED" },
  ticketPerUserLimitExceeded: { message: "Requested quantity exceeds the per-user ticket limit", code: "TICKET_PER_USER_LIMIT_EXCEEDED" },
  bookingNotFound: { message: "Booking not found", code: "BOOKING_NOT_FOUND" },
  bookingEventMismatch: { message: "Booking not found for the selected event", code: "BOOKING_EVENT_MISMATCH" },
  bookingNotConfirmed: { message: "Only confirmed bookings can be checked in", code: "BOOKING_NOT_CONFIRMED" },
  bookingAlreadyCheckedIn: { message: "Booking has already been checked in", code: "BOOKING_ALREADY_CHECKED_IN" },
  checkInAccessDenied: { message: "You can only check in attendees for your own events", code: "CHECKIN_ACCESS_DENIED" },
  reviewEligibilityFailed: { message: "Only confirmed attendees can review an event", code: "REVIEW_ELIGIBILITY_FAILED" },
  userNotFound: { message: "User not found", code: "USER_NOT_FOUND" },
  deleteNotSupported: { message: "Delete is not supported by this delegate", code: "DELETE_NOT_SUPPORTED" }
} as const;

export type AppErrorDetails = Record<string, unknown> | Array<Record<string, unknown>>;

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: AppErrorDetails;

  constructor(message: string, statusCode = 500, code: string = ERROR_DEFINITIONS.internal.code, details?: AppErrorDetails) {
    super(message);
    this.name = new.target.name;
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

export class BadRequestError extends AppError {
  constructor(message: string = ERROR_DEFINITIONS.badRequest.message, code: string = ERROR_DEFINITIONS.badRequest.code, details?: AppErrorDetails) {
    super(message, 400, code, details);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message: string = ERROR_DEFINITIONS.unauthorized.message, code: string = ERROR_DEFINITIONS.unauthorized.code, details?: AppErrorDetails) {
    super(message, 401, code, details);
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = ERROR_DEFINITIONS.forbidden.message, code: string = ERROR_DEFINITIONS.forbidden.code, details?: AppErrorDetails) {
    super(message, 403, code, details);
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = ERROR_DEFINITIONS.notFound.message, code: string = ERROR_DEFINITIONS.notFound.code, details?: AppErrorDetails) {
    super(message, 404, code, details);
  }
}

export class ConflictError extends AppError {
  constructor(message: string = ERROR_DEFINITIONS.conflict.message, code: string = ERROR_DEFINITIONS.conflict.code, details?: AppErrorDetails) {
    super(message, 409, code, details);
  }
}

export class InternalServerError extends AppError {
  constructor(message: string = ERROR_DEFINITIONS.internal.message, code: string = ERROR_DEFINITIONS.internal.code, details?: AppErrorDetails) {
    super(message, 500, code, details);
  }
}

export class RequestValidationError extends BadRequestError {
  constructor(details: Array<{ field: string; message: string }>) {
    super(ERROR_DEFINITIONS.validation.message, ERROR_DEFINITIONS.validation.code, details);
  }
}

export class InvalidCredentialsError extends UnauthorizedError {
  constructor() {
    super(ERROR_DEFINITIONS.invalidCredentials.message, ERROR_DEFINITIONS.invalidCredentials.code);
  }
}

export class InvalidRefreshTokenError extends UnauthorizedError {
  constructor() {
    super(ERROR_DEFINITIONS.invalidRefreshToken.message, ERROR_DEFINITIONS.invalidRefreshToken.code);
  }
}

export class InvalidAccessTokenError extends UnauthorizedError {
  constructor() {
    super(ERROR_DEFINITIONS.invalidAccessToken.message, ERROR_DEFINITIONS.invalidAccessToken.code);
  }
}

export class CurrentUserNotFoundError extends UnauthorizedError {
  constructor() {
    super(ERROR_DEFINITIONS.currentUserNotFound.message, ERROR_DEFINITIONS.currentUserNotFound.code);
  }
}

export class AccessDeniedError extends ForbiddenError {
  constructor() {
    super(ERROR_DEFINITIONS.accessDenied.message, ERROR_DEFINITIONS.accessDenied.code);
  }
}

export class EventNotFoundError extends NotFoundError {
  constructor() {
    super(ERROR_DEFINITIONS.eventNotFound.message, ERROR_DEFINITIONS.eventNotFound.code);
  }
}

export class PublishedEventNotFoundError extends NotFoundError {
  constructor() {
    super(ERROR_DEFINITIONS.publishedEventNotFound.message, ERROR_DEFINITIONS.publishedEventNotFound.code);
  }
}

export class OrganizerEventAccessDeniedError extends ForbiddenError {
  constructor() {
    super(ERROR_DEFINITIONS.organizerEventAccessDenied.message, ERROR_DEFINITIONS.organizerEventAccessDenied.code);
  }
}

export class TicketTypeNotFoundError extends NotFoundError {
  constructor() {
    super(ERROR_DEFINITIONS.ticketTypeNotFound.message, ERROR_DEFINITIONS.ticketTypeNotFound.code);
  }
}

export class TicketTypeEventMismatchError extends BadRequestError {
  constructor() {
    super(ERROR_DEFINITIONS.ticketTypeEventMismatch.message, ERROR_DEFINITIONS.ticketTypeEventMismatch.code);
  }
}

export class TicketInventoryExceededError extends ConflictError {
  constructor() {
    super(ERROR_DEFINITIONS.ticketInventoryExceeded.message, ERROR_DEFINITIONS.ticketInventoryExceeded.code);
  }
}

export class TicketPerUserLimitExceededError extends BadRequestError {
  constructor() {
    super(ERROR_DEFINITIONS.ticketPerUserLimitExceeded.message, ERROR_DEFINITIONS.ticketPerUserLimitExceeded.code);
  }
}

export class BookingNotFoundError extends NotFoundError {
  constructor() {
    super(ERROR_DEFINITIONS.bookingNotFound.message, ERROR_DEFINITIONS.bookingNotFound.code);
  }
}

export class BookingEventMismatchError extends NotFoundError {
  constructor() {
    super(ERROR_DEFINITIONS.bookingEventMismatch.message, ERROR_DEFINITIONS.bookingEventMismatch.code);
  }
}

export class BookingNotConfirmedError extends BadRequestError {
  constructor() {
    super(ERROR_DEFINITIONS.bookingNotConfirmed.message, ERROR_DEFINITIONS.bookingNotConfirmed.code);
  }
}

export class BookingAlreadyCheckedInError extends ConflictError {
  constructor() {
    super(ERROR_DEFINITIONS.bookingAlreadyCheckedIn.message, ERROR_DEFINITIONS.bookingAlreadyCheckedIn.code);
  }
}

export class CheckInAccessDeniedError extends ForbiddenError {
  constructor() {
    super(ERROR_DEFINITIONS.checkInAccessDenied.message, ERROR_DEFINITIONS.checkInAccessDenied.code);
  }
}

export class ReviewEligibilityError extends BadRequestError {
  constructor() {
    super(ERROR_DEFINITIONS.reviewEligibilityFailed.message, ERROR_DEFINITIONS.reviewEligibilityFailed.code);
  }
}

export class UserNotFoundError extends NotFoundError {
  constructor() {
    super(ERROR_DEFINITIONS.userNotFound.message, ERROR_DEFINITIONS.userNotFound.code);
  }
}

export class DeleteNotSupportedError extends InternalServerError {
  constructor() {
    super(ERROR_DEFINITIONS.deleteNotSupported.message, ERROR_DEFINITIONS.deleteNotSupported.code);
  }
}
