import { prisma } from "../config/prisma.config.js";

export class AuthRepository {
  /**
   * Fetches a user record for credential-based authentication.
   * @param email The email address supplied at login time.
   * @returns The user and organizer profile needed for auth decisions.
   */
  async findUserByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
      include: { organizerProfile: true }
    });
  }

  /**
   * Fetches a user record for token refresh responses.
   * @param id The authenticated user identifier.
   * @returns The user fields exposed in auth responses.
   */
  async findUserById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        fullName: true,
        role: true,
        organizerEnabled: true
      }
    });
  }
}
