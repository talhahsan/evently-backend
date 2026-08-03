import type { Role } from "@prisma/client";

export interface AuthUserResponseDto {
  id: string;
  email: string;
  fullName: string;
  role: Role;
  organizerEnabled: boolean;
}

export interface AuthResponseDto {
  accessToken: string;
  refreshToken: string;
  user: AuthUserResponseDto;
}
