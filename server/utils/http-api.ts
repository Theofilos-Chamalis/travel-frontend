import { FetchError } from 'ofetch';

const passOnError = (error: unknown): never => {
  if (error instanceof FetchError && error.status && error.status < 500) {
    throw createError({
      statusCode: error.status,
      message: error.data?.message ?? error.statusText,
    });
  }
  console.error(error);
  throw createError({
    statusCode: 502,
    message: 'Trips are not available right now. Please try again soon.',
  });
};

export const createHttpApi = (baseURL: string): TravelApi => {
  const call = <T>(
    path: string,
    method: 'GET' | 'POST' | 'DELETE' = 'GET',
    body?: BookingRequest,
  ): Promise<T> =>
    $fetch<T>(path, { baseURL, method, body, retry: 0 }).catch(passOnError);
  const bookingPath = (id: string) => `/bookings/${encodeURIComponent(id)}`;

  return {
    listTrips: () => call('/destinations'),
    findTrip: (slug) => call(`/destinations/${encodeURIComponent(slug)}`),
    book: (request) => call('/bookings', 'POST', request),
    confirm: (id) => call(`${bookingPath(id)}/confirm`, 'POST'),
    cancel: (id) => call(bookingPath(id), 'DELETE'),
  };
};
