export interface Moods {
  nature: number;
  relax: number;
  history: number;
  culture: number;
  party: number;
}

export type Mood = keyof Moods;

export interface Trip {
  id: string;
  slug: string;
  name: string;
  description: string;
  startsOn: string;
  endsOn: string;
  priceCents: number;
  capacity: number;
  seatsAvailable: number;
  moods: Moods;
}

export interface Booking {
  id: string;
  destinationId: string;
  seats: number;
  totalCents: number;
  status: 'held' | 'confirmed' | 'expired';
  expiresAt: string;
}
