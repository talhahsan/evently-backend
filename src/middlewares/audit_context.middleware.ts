import type { NextFunction, Request, Response } from "express";

export function auditContextMiddleware(_req: Request, res: Response, next: NextFunction) {
  res.locals.audit = {};
  next();
}
