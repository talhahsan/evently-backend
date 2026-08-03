import type { NextFunction, Request, Response } from "express";
import { INTERNAL_RESPONSES } from "../constants/app.constant.js";
import { AppError } from "../errors/app.error.js";

export function errorHandler(error: Error, _req: Request, res: Response, _next: NextFunction) {
  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      success: false,
      message: error.message,
      code: error.code,
      data: null,
      ...(error.details ? { details: error.details } : {})
    });
    return;
  }

  console.error(error);

  res.status(500).json({
    success: false,
    message: INTERNAL_RESPONSES.internalServerError.message,
    code: INTERNAL_RESPONSES.internalServerError.code,
    data: null
  });
}
