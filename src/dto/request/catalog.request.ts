export interface CategoryRequestDto {
  name: string;
  description?: string;
}

export interface VenueRequestDto {
  name: string;
  address: string;
  city: string;
  country: string;
  capacity: number;
}
