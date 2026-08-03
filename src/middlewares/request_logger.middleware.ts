import type { NextFunction, Request, Response } from "express";
import { REQUEST_CONTEXT } from "../constants/app.constant.js";
import { services } from "../container/index.js";

export function requestLoggerMiddleware(req: Request, res: Response, next: NextFunction) {
  const startedAt = Date.now();
  const originalJson = res.json.bind(res);
  let errorPayload: unknown;

  res.json = ((body: unknown) => {
    errorPayload = body;
    return originalJson(body);
  }) as Response["json"];

  res.on("finish", () => {
    void services.log.writeRequestLog({
      requestId: req.requestId ?? REQUEST_CONTEXT.unknownRequestId,
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: Date.now() - startedAt,
      ip: req.ip,
      userAgent: req.get(REQUEST_CONTEXT.userAgentHeader),
      userId: res.locals.user?.id,
      error: res.statusCode >= 400 ? errorPayload : undefined
    });
  });

  next();
}
