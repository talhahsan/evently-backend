export abstract class BaseController {
  /**
   * Normalizes Express path params into a single string value.
   * @param value The raw route param which may be undefined or array-shaped.
   * @returns A plain string value safe for service calls.
   */
  protected getParam(value: string | string[] | undefined) {
    try {
      return Array.isArray(value) ? value[0] : value ?? "";
    } catch (error) {
      throw error;
    }
  }
}
