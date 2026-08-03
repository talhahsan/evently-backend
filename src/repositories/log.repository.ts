import { AuditLogModel } from "../models/audit_log.model.js";
import { RequestLogModel } from "../models/request_log.model.js";

export interface CreateAuditLogInput {
  actorId?: string;
  action: string;
  entityType: string;
  entityId?: string;
  before?: unknown;
  after?: unknown;
  metadata?: Record<string, unknown>;
}

export interface CreateRequestLogInput {
  requestId: string;
  method: string;
  path: string;
  statusCode: number;
  durationMs: number;
  ip?: string;
  userAgent?: string;
  userId?: string;
  error?: unknown;
}

export class LogRepository {
  /**
   * Persists an audit record for state-changing workflows.
   * @param input Describes the actor, action, entity, and before/after state.
   * @returns The stored audit document.
   */
  async createAuditLog(input: CreateAuditLogInput) {
    return AuditLogModel.create(input);
  }

  /**
   * Persists a request log record for request tracing and debugging.
   * @param input Captures the HTTP request result and timing context.
   * @returns The stored request log document.
   */
  async createRequestLog(input: CreateRequestLogInput) {
    return RequestLogModel.create(input);
  }
}
