import type { ApiResponseDto } from "../dto/response/index.js";

export function apiResponse<T>(message: string, code: string, data: T): ApiResponseDto<T> {
  return {
    success: true,
    message,
    code,
    data
  };
}
