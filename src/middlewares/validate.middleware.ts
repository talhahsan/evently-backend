import type { NextFunction, Request, Response } from "express";
import { ZodError, type ZodSchema } from "zod";
import { REQUEST_CONTEXT } from "../constants/app.constant.js";
import { RequestValidationError } from "../errors/app.error.js";

interface ValidateOptions {
  body?: ZodSchema;
  params?: ZodSchema;
  query?: ZodSchema;
}

/**
 * Validates request input at the HTTP boundary before controller logic runs.
 * @param schemas Optional Zod schemas for request body, params, and query.
 * @returns Express middleware that parses and normalizes validated input.
 */
export function validateRequest(schemas: ValidateOptions) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      if (schemas.body) {
        req.body = schemas.body.parse(req.body);
      }

      if (schemas.params) {
        req.params = schemas.params.parse(req.params);
      }

      if (schemas.query) {
        req.query = schemas.query.parse(req.query);
      }

      next();
    } catch (error) {
      if (error instanceof ZodError) {
        next(new RequestValidationError(
          error.issues.map((issue) => ({
            field: issue.path.join(".") || REQUEST_CONTEXT.validationRequestField,
            message: issue.message
          }))
        ));
        return;
      }

      next(error);
    }
  };
}
