import { FetchError } from 'ofetch';

export const errorMessage = (error: unknown): string =>
  error instanceof FetchError && error.data?.message
    ? error.data.message
    : 'Something went wrong. Please try again.';
