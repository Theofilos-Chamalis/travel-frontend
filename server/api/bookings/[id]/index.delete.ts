export default defineEventHandler(async (event) => {
  await useTravelApi().cancel(getRouterParam(event, 'id') ?? '');
  return sendNoContent(event);
});
