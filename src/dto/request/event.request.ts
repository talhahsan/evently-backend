export interface EventTicketTypeInputDto {
  name: string;
  price: number;
  quantity: number;
  salesStartAt: string;
  salesEndAt: string;
  perUserLimit: number;
}

export interface EventMediaInputDto {
  url: string;
  altText?: string;
}

export interface CreateEventRequestDto {
  title: string;
  slug: string;
  summary: string;
  description: string;
  startAt: string;
  endAt: string;
  featured?: boolean;
  categoryId: string;
  venueId: string;
  media?: EventMediaInputDto[];
  ticketTypes: EventTicketTypeInputDto[];
}

export interface UpdateEventRequestDto extends Partial<CreateEventRequestDto> {}
