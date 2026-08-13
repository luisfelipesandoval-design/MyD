export interface RSVPData {
  fullName: string;
  attending: 'yes' | 'no' | null;
  guestsCount: number;
  guestNames?: string;
  dietaryRestrictions?: string;
  message?: string;
  submittedAt?: string;
}

export interface VenueInfo {
  id: 'ceremonia' | 'recepcion';
  title: string;
  placeName: string;
  address: string;
  time: string;
  icon: string;
  mapEmbedUrl: string;
  googleMapsUrl: string;
  wazeUrl: string;
}
