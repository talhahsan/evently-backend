export const API_RESPONSES = {
  health: { message: "OK", code: "HEALTH_OK" },
  admin: {
    usersFetched: { message: "Users fetched", code: "ADMIN_USERS_FETCHED" },
    eventsFetched: { message: "Events fetched", code: "ADMIN_EVENTS_FETCHED" }
  },
  auth: {
    loginSuccess: { message: "Login successful", code: "AUTH_LOGIN_SUCCESS" },
    refreshSuccess: { message: "Token refreshed", code: "AUTH_REFRESH_SUCCESS" },
    logoutSuccess: { message: "Logout successful", code: "AUTH_LOGOUT_SUCCESS" }
  },
  booking: {
    created: { message: "Booking created", code: "BOOKING_CREATED" },
    listFetched: { message: "Bookings fetched", code: "BOOKING_LIST_FETCHED" },
    detailFetched: { message: "Booking fetched", code: "BOOKING_DETAIL_FETCHED" },
    checkInCompleted: { message: "Check-in completed", code: "CHECK_IN_COMPLETED" }
  },
  catalog: {
    categoriesFetched: { message: "Categories fetched", code: "CATEGORY_LIST_FETCHED" },
    categoryCreated: { message: "Category created", code: "CATEGORY_CREATED" },
    venuesFetched: { message: "Venues fetched", code: "VENUE_LIST_FETCHED" },
    venueCreated: { message: "Venue created", code: "VENUE_CREATED" }
  },
  event: {
    created: { message: "Event created", code: "EVENT_CREATED" },
    updated: { message: "Event updated", code: "EVENT_UPDATED" },
    listFetched: { message: "Events fetched", code: "EVENT_LIST_FETCHED" },
    detailFetched: { message: "Event fetched", code: "EVENT_DETAIL_FETCHED" },
    organizerFetched: { message: "Organizer events fetched", code: "ORGANIZER_EVENTS_FETCHED" },
    published: { message: "Event published", code: "EVENT_PUBLISHED" },
    unpublished: { message: "Event unpublished", code: "EVENT_UNPUBLISHED" },
    featuredFetched: { message: "Featured events fetched", code: "FEATURED_EVENTS_FETCHED" },
    upcomingFetched: { message: "Upcoming events fetched", code: "UPCOMING_EVENTS_FETCHED" }
  },
  favorite: {
    created: { message: "Event saved", code: "FAVORITE_CREATED" },
    removed: { message: "Event unsaved", code: "FAVORITE_REMOVED" },
    listFetched: { message: "Saved events fetched", code: "FAVORITE_LIST_FETCHED" }
  },
  notification: {
    listFetched: { message: "Notifications fetched", code: "NOTIFICATIONS_FETCHED" }
  },
  review: {
    saved: { message: "Review saved", code: "REVIEW_SAVED" }
  },
  user: {
    profileFetched: { message: "Profile fetched", code: "USER_PROFILE_FETCHED" },
    profileUpdated: { message: "Profile updated", code: "USER_PROFILE_UPDATED" }
  }
} as const;

export const AUDIT_LOG_ACTIONS = {
  bookingCreated: "booking.created",
  bookingCheckedIn: "booking.checked_in",
  categoryCreated: "category.created",
  eventCreated: "event.created",
  eventUpdated: "event.updated",
  eventPublished: "event.published",
  eventUnpublished: "event.unpublished",
  userProfileUpdated: "user.profile.updated",
  venueCreated: "venue.created"
} as const;

export const AUDIT_ENTITY_TYPES = {
  booking: "booking",
  category: "category",
  event: "event",
  user: "user",
  venue: "venue"
} as const;

export const NOTIFICATION_MESSAGES = {
  bookingCreatedTitle: "Booking created",
  checkInCompletedTitle: "Check-in completed",
  bookingCreatedBody: (eventTitle: string) => `Your booking for ${eventTitle} was created.`,
  checkInCompletedBody: (eventTitle: string) => `Your ticket for ${eventTitle} has been checked in.`
} as const;

export const VALIDATION_MESSAGES = {
  eventUpdateRequiresField: "At least one field is required for update"
} as const;

export const INTERNAL_RESPONSES = {
  internalServerError: { message: "Internal server error", code: "INTERNAL_ERROR" }
} as const;

export const REQUEST_CONTEXT = {
  authSchemePrefix: "Bearer ",
  requestIdHeader: "x-request-id",
  unknownRequestId: "unknown",
  userAgentHeader: "user-agent",
  validationRequestField: "request",
  cacheTtlStrategy: "EX"
} as const;
