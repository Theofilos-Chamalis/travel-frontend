<script setup lang="ts">
const { trip } = defineProps<{ trip: Trip }>();
</script>

<template>
  <NuxtLink :to="`/trips/${trip.slug}`" class="group block rounded-2xl">
    <div class="overflow-hidden rounded-2xl">
      <TripPhoto
        :slug="trip.slug"
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        class="aspect-4/3 w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
      />
    </div>
    <h3
      class="mt-4 font-display text-xl leading-snug font-bold text-balance underline-offset-4 group-hover:underline"
    >
      {{ trip.name }}
    </h3>
    <p class="mt-1 text-quiet">{{ formatDates(trip) }}</p>
    <p class="mt-2 flex items-baseline justify-between gap-4">
      <span class="font-semibold">{{ formatPrice(trip.priceCents) }}</span>
      <SeatsLeft :seats="trip.seatsAvailable" />
    </p>
  </NuxtLink>
</template>
