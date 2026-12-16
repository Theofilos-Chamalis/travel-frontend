<script setup lang="ts">
const route = useRoute('trips-slug');
const { data, error } = await useFetch<Trip>(`/api/trips/${route.params.slug}`);

if (!data.value) {
  throw createError({
    statusCode: error.value?.statusCode ?? 404,
    message: error.value?.message,
    fatal: true,
  });
}

const trip = data.value;

useSeoMeta({
  title: trip.name,
  description: trip.description,
  ogTitle: trip.name,
  ogDescription: trip.description,
  ogImage: PHOTOS[trip.slug] && `/trips/${trip.slug}-1920.webp`,
});
</script>

<template>
  <article>
    <div class="sm:px-4">
      <TripPhoto
        :slug="trip.slug"
        sizes="100vw"
        eager
        class="h-[45svh] w-full sm:h-[60svh] sm:rounded-3xl"
      />
    </div>
    <div
      class="page mt-8 grid items-start gap-10 sm:mt-12 lg:grid-cols-[1fr_24rem] lg:gap-20"
    >
      <div>
        <p class="text-lg font-semibold text-quiet">
          {{ formatDates(trip) }}, {{ countNights(trip) }} nights
        </p>
        <h1 class="mt-2 text-4xl sm:text-6xl">{{ trip.name }}</h1>
        <p class="mt-6 max-w-prose text-lg leading-relaxed">
          {{ trip.description }}
        </p>
        <h2 class="mt-12 text-2xl">What kind of trip it is</h2>
        <MoodBars :moods="trip.moods" class="mt-5 max-w-md" />
      </div>
      <BookingForm :trip="trip" class="lg:sticky lg:top-6" />
    </div>
  </article>
</template>
