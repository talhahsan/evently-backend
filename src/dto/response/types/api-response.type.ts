export interface ApiResponseDto<T> {
  success: true;
  message: string;
  code: string;
  data: T;
}
