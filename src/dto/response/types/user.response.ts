import type { Role } from "@prisma/client";
import type { NotificationResponseDto } from "./notification.response.js";

export interface OrganizerProfileResponseDto {
  id: string;
  userId: string;
  displayName: string;
  bio: string | null;
  phoneNumber: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfileResponseDto {
  id: string;
  email: string;
  fullName: string;
  avatarUrl: string | null;
  role: Role;
  organizerEnabled: boolean;
  createdAt: string;
  updatedAt: string;
  organizerProfile: OrganizerProfileResponseDto | null;
  notifications: NotificationResponseDto[];
}
