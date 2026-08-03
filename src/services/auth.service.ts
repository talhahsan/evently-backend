import bcrypt from "bcrypt";
import { REQUEST_CONTEXT } from "../constants/app.constant.js";
import redis from "../config/redis.config.js";
import { CurrentUserNotFoundError, InvalidCredentialsError, InvalidRefreshTokenError } from "../errors/app.error.js";
import type { LoginRequestDto, RefreshTokenRequestDto } from "../dto/request/auth.request.js";
import { mapAuthResponse } from "../dto/response/index.js";
import { AuthRepository } from "../repositories/auth.repository.js";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/jwt.util.js";

export class AuthService {
  constructor(private readonly authRepository: AuthRepository) {}

  /**
   * Authenticates a user by email and password and issues access/refresh tokens.
   * @param data The login payload received from the auth controller.
   * @returns Tokens and the lightweight signed-in user payload.
   */
  async login(data: LoginRequestDto) {
    try {
      const user = await this.authRepository.findUserByEmail(data.email);
      if (!user) {
        throw new InvalidCredentialsError();
      }

      const passwordMatches = await bcrypt.compare(data.password, user.passwordHash);
      if (!passwordMatches) {
        throw new InvalidCredentialsError();
      }

      const payload = {
        sub: user.id,
        email: user.email,
        role: user.role
      };

      const accessToken = signAccessToken(payload);
      const refreshToken = signRefreshToken(payload);

      await redis.set(`refresh:${user.id}`, refreshToken, REQUEST_CONTEXT.cacheTtlStrategy, 60 * 60 * 24 * 7);

      return mapAuthResponse({
        accessToken,
        refreshToken,
        user: {
          id: user.id,
          email: user.email,
          fullName: user.fullName,
          role: user.role,
          organizerEnabled: user.organizerEnabled
        }
      });
    } catch (error) {
      throw error;
    }
  }

  /**
   * Exchanges a valid refresh token for a fresh access token pair.
   * @param data The refresh token payload coming from the client.
   * @returns New auth tokens and the lightweight current-user payload.
   */
  async refresh(data: RefreshTokenRequestDto) {
    try {
      const payload = verifyRefreshToken(data.refreshToken);
      const storedRefreshToken = await redis.get(`refresh:${payload.sub}`);

      if (!storedRefreshToken || storedRefreshToken !== data.refreshToken) {
        throw new InvalidRefreshTokenError();
      }

      const user = await this.authRepository.findUserById(payload.sub);
      if (!user) {
        throw new CurrentUserNotFoundError();
      }

      const nextPayload = {
        sub: user.id,
        email: user.email,
        role: user.role
      };

      const accessToken = signAccessToken(nextPayload);
      const refreshToken = signRefreshToken(nextPayload);

      await redis.set(`refresh:${user.id}`, refreshToken, REQUEST_CONTEXT.cacheTtlStrategy, 60 * 60 * 24 * 7);

      return mapAuthResponse({
        accessToken,
        refreshToken,
        user
      });
    } catch (error) {
      throw error;
    }
  }

  /**
   * Revokes a user's stored refresh token to end local sessions.
   * @param userId The signed-in user performing logout.
   * @returns A void completion for controller-level success responses.
   */
  async logout(userId: string) {
    try {
      await redis.del(`refresh:${userId}`);
    } catch (error) {
      throw error;
    }
  }
}
