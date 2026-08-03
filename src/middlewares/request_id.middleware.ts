import type { NextFunction, Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { REQUEST_CONTEXT } from "../constants/app.constant.js";

export function requestIdMiddleware(req: Request, res: Response, next: NextFunction) {
  const requestId = uuidv4();
  req.requestId = requestId;
  res.setHeader(REQUEST_CONTEXT.requestIdHeader, requestId);
  next();
}
