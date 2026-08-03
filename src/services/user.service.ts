import { AUDIT_ENTITY_TYPES, AUDIT_LOG_ACTIONS } from "../constants/app.constant.js";
import { UserNotFoundError } from "../errors/app.error.js";
import type { UpdateProfileRequestDto } from "../dto/request/user.request.js";
import { mapUserProfileResponse } from "../dto/response/index.js";
import { UserRepository } from "../repositories/user.repository.js";
import { LogService } from "./log.service.js";

export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly logService: LogService
  ) {}

  /**
   * Returns the current authenticated user's profile.
   * @param userId The user identifier from the access token.
   * @returns The full profile payload exposed by `/users/me`.
   */
  async getMe(userId: string) {
    try {
      const profile = await this.userRepository.findProfileById(userId);
      if (!profile) {
        throw new UserNotFoundError();
      }

      return mapUserProfileResponse(profile);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Updates the current user's profile and captures an audit log for the change.
   * @param userId The profile owner.
   * @param data The requested profile mutation fields.
   * @returns The updated profile payload.
   */
  async updateMe(userId: string, data: UpdateProfileRequestDto) {
    try {
      const before = await this.getMe(userId);
      const after = await this.userRepository.updateProfile(userId, data);

      await this.logService.writeAuditLog({
        actorId: userId,
        action: AUDIT_LOG_ACTIONS.userProfileUpdated,
        entityType: AUDIT_ENTITY_TYPES.user,
        entityId: userId,
        before,
        after
      });

      return mapUserProfileResponse(after);
    } catch (error) {
      throw error;
    }
  }
}
