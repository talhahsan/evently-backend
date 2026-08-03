import type { Role } from "@prisma/client";

declare global {
  namespace Express {
    interface Request {
      requestId?: string;
    }

    interface Locals {
      user?: {
        id: string;
        email: string;
        role: Role;
      };
      userRoles?: string[];
      audit?: {
        actorId?: string;
        action?: string;
        entityType?: string;
        entityId?: string;
        before?: unknown;
        after?: unknown;
        metadata?: Record<string, unknown>;
      };
    }
  }
}

export {};
