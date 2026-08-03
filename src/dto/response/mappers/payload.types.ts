import type { Prisma, Role } from "@prisma/client";

const eventResponseInclude = {
  category: true,
  venue: true,
  organizer: {
    select: {
      id: true,
      fullName: true,
      email: true
    }
  },
  media: true,
  ticketTypes: true
} satisfies Prisma.EventInclude;

const bookingResponseInclude = {
  items: {
    include: {
      ticketType: true
    }
  },
  event: true
} satisfies Prisma.BookingInclude;

const favoriteResponseInclude = {
  event: {
    include: {
      category: true,
      venue: true
    }
  }
} satisfies Prisma.FavoriteInclude;

const userProfileResponseInclude = {
  organizerProfile: true,
  notifications: {
    orderBy: { createdAt: "desc" },
    take: 5
  }
} satisfies Prisma.UserInclude;

const adminUserResponseInclude = {
  organizerProfile: true
} satisfies Prisma.UserInclude;

const adminEventResponseInclude = {
  category: true,
  venue: true,
  organizer: true
} satisfies Prisma.EventInclude;

export type EventRecord = Prisma.EventGetPayload<{ include: typeof eventResponseInclude }>;
export type BookingRecord = Prisma.BookingGetPayload<{ include: typeof bookingResponseInclude }>;
export type FavoriteRecord = Prisma.FavoriteGetPayload<{ include: typeof favoriteResponseInclude }>;
export type UserProfileRecord = Prisma.UserGetPayload<{ include: typeof userProfileResponseInclude }>;
export type AdminUserRecord = Prisma.UserGetPayload<{ include: typeof adminUserResponseInclude }>;
export type AdminEventRecord = Prisma.EventGetPayload<{ include: typeof adminEventResponseInclude }>;
export type OrganizerProfileRecord = NonNullable<UserProfileRecord["organizerProfile"]>;
export type NotificationRecord = Prisma.NotificationGetPayload<Record<string, never>>;
export type ReviewRecord = Prisma.ReviewGetPayload<Record<string, never>>;
export type CategoryRecord = Prisma.EventCategoryGetPayload<Record<string, never>>;
export type VenueRecord = Prisma.VenueGetPayload<Record<string, never>>;
export type CheckInRecord = Prisma.CheckInGetPayload<Record<string, never>>;
export type AuthUserRecord = {
  id: string;
  email: string;
  fullName: string;
  role: Role;
  organizerEnabled: boolean;
};
