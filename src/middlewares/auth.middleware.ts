import type { NextFunction, Request, Response } from "express";
import { REQUEST_CONTEXT } from "../constants/app.constant.js";
import { prisma } from "../config/prisma.config.js";
import { AppError, CurrentUserNotFoundError, InvalidAccessTokenError } from "../errors/app.error.js";
import { verifyAccessToken } from "../utils/jwt.util.js";

export async function authenticateToken(req: Request, res: Response, next: NextFunction) {
  try {
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith(REQUEST_CONTEXT.authSchemePrefix)) {
      return next();
    }

    const token = authorization.replace(REQUEST_CONTEXT.authSchemePrefix, "");
    const payload = verifyAccessToken(token);
    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
      select: { id: true, email: true, role: true }
    });

    if (!user) {
      throw new CurrentUserNotFoundError();
    }

    res.locals.user = user;
    res.locals.audit = {
      ...res.locals.audit,
      actorId: user.id
    };

    next();
  } catch (error) {
    next(error instanceof AppError ? error : new InvalidAccessTokenError());
  }
}
