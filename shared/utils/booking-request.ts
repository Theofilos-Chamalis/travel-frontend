import { z } from 'zod';

export const MAX_SEATS = 5;

export const bookingRequest = z.object({
  destinationId: z.uuid(),
  email: z.email('Enter a valid email address').max(256),
  seats: z.int().min(1).max(MAX_SEATS),
});

export type BookingRequest = z.infer<typeof bookingRequest>;
