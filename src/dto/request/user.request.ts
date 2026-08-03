export interface UpdateProfileRequestDto {
  fullName?: string;
  avatarUrl?: string;
  organizerEnabled?: boolean;
  organizerProfile?: {
    displayName: string;
    bio?: string;
    phoneNumber?: string;
  };
}
