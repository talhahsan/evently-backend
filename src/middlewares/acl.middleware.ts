import type { NextFunction, Request, Response } from "express";
import { acl } from "../config/acl.config.js";
import { GUEST_ROLE, GUEST_USER_ID } from "../constants/acl.constant.js";
import { AccessDeniedError } from "../errors/app.error.js";
import { normalizeAclPath } from "../utils/acl_path_normalize.util.js";

export async function checkAccess(req: Request, res: Response, next: NextFunction) {
  try {
    const user = res.locals.user;
    const userId = user?.id ?? GUEST_USER_ID;
    const path = normalizeAclPath(req.path.replace(/^\/api\/v1/, ""));
    const method = req.method.toLowerCase();

    if (!user) {
      await new Promise<void>((resolve, reject) => {
        acl.addUserRoles(GUEST_USER_ID, GUEST_ROLE, (error) => {
          if (error) {
            reject(error);
            return;
          }

          resolve();
        });
      });
    }

    const allowed = await new Promise<boolean>((resolve) => {
      acl.isAllowed(userId, path, method, (_error, isAllowed) => {
        resolve(Boolean(isAllowed));
      });
    });

    if (!allowed) {
      throw new AccessDeniedError();
    }

    next();
  } catch (error) {
    next(error);
  }
}
