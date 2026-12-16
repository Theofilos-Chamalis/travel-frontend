const price = new Intl.NumberFormat('en-IE', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 0,
});

const dates = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const DAY = 24 * 60 * 60 * 1000;

export const formatPrice = (cents: number): string => price.format(cents / 100);

export const formatDates = ({ startsOn, endsOn }: Trip): string =>
  dates.formatRange(new Date(startsOn), new Date(endsOn));

export const countNights = ({ startsOn, endsOn }: Trip): number =>
  Math.round((Date.parse(endsOn) - Date.parse(startsOn)) / DAY);

export const formatSeats = (seats: number): string =>
  seats === 1 ? '1 seat' : `${seats} seats`;
