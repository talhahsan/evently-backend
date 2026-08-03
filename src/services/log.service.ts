import { LogRepository, type CreateAuditLogInput, type CreateRequestLogInput } from "../repositories/log.repository.js";

export class LogService {
  constructor(private readonly logRepository: LogRepository) {}

  /**
   * Writes an audit log for domain mutations.
   * @param input Describes the business action and state transition.
   * @returns The persisted audit log document.
   */
  async writeAuditLog(input: CreateAuditLogInput) {
    try {
      return await this.logRepository.createAuditLog(input);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Writes a request log for every completed HTTP request.
   * @param input Describes request outcome, latency, and error context.
   * @returns The persisted request log document.
   */
  async writeRequestLog(input: CreateRequestLogInput) {
    try {
      return await this.logRepository.createRequestLog(input);
    } catch (error) {
      throw error;
    }
  }
}
