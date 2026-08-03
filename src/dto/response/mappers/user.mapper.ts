import type { OrganizerProfileResponseDto, UserProfileResponseDto } from "../types/user.response.js";
import type { OrganizerProfileRecord, UserProfileRecord } from "./payload.types.js";
import { mapNotificationResponse } from "./notification.mapper.js";
import { toIsoString } from "./utils.js";

export function mapOrganizerProfileResponse(profile: OrganizerProfileRecord): OrganizerProfileResponseDto {
  return {
    id: profile.id,
    userId: profile.userId,
    displayName: profile.displayName,
    bio: profile.bio,
    phoneNumber: profile.phoneNumber,
    createdAt: toIsoString(profile.createdAt),
    updatedAt: toIsoString(profile.updatedAt)
  };
}

export function mapUserProfileResponse(user: UserProfileRecord): UserProfileResponseDto {
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    avatarUrl: user.avatarUrl,
    role: user.role,
    organizerEnabled: user.organizerEnabled,
    createdAt: toIsoString(user.createdAt),
    updatedAt: toIsoString(user.updatedAt),
    organizerProfile: user.organizerProfile ? mapOrganizerProfileResponse(user.organizerProfile) : null,
    notifications: user.notifications.map(mapNotificationResponse)
  };
}
