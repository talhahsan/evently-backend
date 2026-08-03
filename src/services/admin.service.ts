import { AdminRepository } from "../repositories/admin.repository.js";
import { mapAdminEventResponse, mapAdminUserResponse } from "../dto/response/index.js";

export class AdminService {
  constructor(private readonly adminRepository: AdminRepository) {}

  /**
   * Lists platform users for admin management screens.
   * @returns The full admin-facing user list.
   */
  async listUsers() {
    try {
      return (await this.adminRepository.listUsers()).map(mapAdminUserResponse);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Lists platform events for admin moderation screens.
   * @returns The full admin-facing event list.
   */
  async listEvents() {
    try {
      return (await this.adminRepository.listEvents()).map(mapAdminEventResponse);
    } catch (error) {
      throw error;
    }
  }
}
