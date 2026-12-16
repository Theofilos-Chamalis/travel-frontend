export default defineEventHandler((event) =>
  useTravelApi().findTrip(
    getRouterParam(event, 'slug', { decode: true }) ?? '',
  ),
);
