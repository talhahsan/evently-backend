import { Event, Prisma, User } from "@prisma/client";
import { prisma } from "../config/prisma.config.js";
import { BaseRepository } from "./base.repository.js";

export class AdminRepository extends BaseRepository<
  never,
  never,
  never,
  never,
  never,
  never,
  Prisma.UserFindManyArgs | Prisma.EventFindManyArgs,
  User[] | Event[],
  never
> {
  constructor() {
    super(prisma.user as never);
  }

  /**
   * Lists platform users for admin oversight.
   * @returns Users sorted by newest registration first.
   */
  async listUsers() {
    return prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      include: { organizerProfile: true }
    });
  }

  /**
   * Lists all events regardless of lifecycle status for moderation.
   * @returns Events sorted by newest creation first.
   */
  async listEvents() {
    return prisma.event.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        category: true,
        venue: true,
        organizer: true
      }
    });
  }
}
