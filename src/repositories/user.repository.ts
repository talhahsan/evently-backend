import { Prisma, User } from "@prisma/client";
import { prisma } from "../config/prisma.config.js";
import type { UpdateProfileRequestDto } from "../dto/request/user.request.js";
import { BaseRepository } from "./base.repository.js";

export class UserRepository extends BaseRepository<
  Prisma.UserCreateArgs,
  User,
  Prisma.UserUpdateArgs,
  User,
  Prisma.UserFindUniqueArgs,
  User | null,
  Prisma.UserFindManyArgs,
  User[],
  Prisma.UserDeleteArgs
> {
  constructor() {
    super(prisma.user);
  }

  /**
   * Reads the current user profile with organizer details and unread notification count context.
   * @param userId The user whose profile is being requested.
   * @returns The full user profile shape for `/users/me`.
   */
  async findProfileById(userId: string) {
    return prisma.user.findUnique({
      where: { id: userId },
      include: {
        organizerProfile: true,
        notifications: {
          orderBy: { createdAt: "desc" },
          take: 5
        }
      }
    });
  }

  /**
   * Updates the user profile and organizer profile in one workflow.
   * @param userId The user being updated.
   * @param data The profile mutation payload coming from the API layer.
   * @returns The updated user profile with organizer details.
   */
  async updateProfile(userId: string, data: UpdateProfileRequestDto) {
    return prisma.user.update({
      where: { id: userId },
      data: {
        fullName: data.fullName,
        avatarUrl: data.avatarUrl,
        organizerEnabled: data.organizerEnabled,
        organizerProfile: data.organizerProfile
          ? {
              upsert: {
                create: data.organizerProfile,
                update: data.organizerProfile
              }
            }
          : undefined
      },
      include: {
        organizerProfile: true,
        notifications: {
          orderBy: { createdAt: "desc" },
          take: 5
        }
      }
    });
  }
}
