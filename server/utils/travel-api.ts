export interface TravelApi {
  listTrips(): Promise<Trip[]>;
  findTrip(slug: string): Promise<Trip>;
  book(request: BookingRequest): Promise<Booking>;
  confirm(bookingId: string): Promise<Booking>;
  cancel(bookingId: string): Promise<void>;
}

/** The travel-backend when its address is set, otherwise the built-in demo. */
export const useTravelApi = (): TravelApi => {
  const { apiUrl } = useRuntimeConfig();
  return apiUrl ? createHttpApi(apiUrl) : demoApi;
};
