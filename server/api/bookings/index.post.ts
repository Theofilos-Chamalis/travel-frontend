export default defineEventHandler(async (event) => {
  const { data, error } = await readValidatedBody(event, (body) =>
    bookingRequest.safeParse(body),
  );
  if (error) {
    throw createError({
      statusCode: 400,
      message: error.issues.map(({ message }) => message).join('. '),
    });
  }
  setResponseStatus(event, 201);
  return useTravelApi().book(data);
});
