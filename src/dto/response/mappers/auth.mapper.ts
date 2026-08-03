import type { AuthResponseDto, AuthUserResponseDto } from "../types/auth.response.js";
import type { AuthUserRecord } from "./payload.types.js";

function mapAuthUserResponse(user: AuthUserRecord): AuthUserResponseDto {
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    organizerEnabled: user.organizerEnabled
  };
}

export function mapAuthResponse(payload: {
  accessToken: string;
  refreshToken: string;
  user: AuthUserRecord;
}): AuthResponseDto {
  return {
    accessToken: payload.accessToken,
    refreshToken: payload.refreshToken,
    user: mapAuthUserResponse(payload.user)
  };
}
