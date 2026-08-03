export interface CreateBookingItemRequestDto {
  ticketTypeId: string;
  quantity: number;
}

export interface CreateBookingRequestDto {
  eventId: string;
  paymentStatus?: "PENDING" | "PAID" | "FAILED" | "REFUNDED";
  items: CreateBookingItemRequestDto[];
}
