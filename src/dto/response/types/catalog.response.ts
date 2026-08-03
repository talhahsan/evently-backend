export interface CategoryResponseDto {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface VenueResponseDto {
  id: string;
  name: string;
  address: string;
  city: string;
  country: string;
  capacity: number;
  createdAt: string;
  updatedAt: string;
}
