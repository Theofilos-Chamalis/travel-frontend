export default defineEventHandler((event) =>
  useTravelApi().confirm(getRouterParam(event, 'id') ?? ''),
);
