<script setup lang="ts">
const { data: trips } = await useFetch('/api/trips');

const mood = ref<Mood | null>(null);

const nextTrip = computed(() => trips.value?.[0]);
const orderedTrips = computed(() => {
  const all = trips.value ?? [];
  const chosen = mood.value;
  return chosen
    ? all.toSorted(
        (first, second) => second.moods[chosen] - first.moods[chosen],
      )
    : all;
});
</script>

<template>
  <div>
    <section v-if="nextTrip" class="sm:px-4">
      <div
        class="relative isolate flex min-h-[75svh] items-end overflow-hidden sm:rounded-3xl"
      >
        <TripPhoto
          :slug="nextTrip.slug"
          sizes="100vw"
          eager
          class="absolute inset-0 -z-20 size-full"
        />
        <div
          class="absolute inset-0 -z-10 bg-linear-to-t from-black/75 via-black/25 to-transparent"
        />
        <div class="w-full p-5 text-white sm:p-10">
          <p class="text-lg font-semibold">
            Next to leave, {{ formatDates(nextTrip) }}
          </p>
          <h1 class="mt-2 max-w-4xl text-4xl sm:text-6xl lg:text-7xl">
            {{ nextTrip.name }}
          </h1>
          <div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <NuxtLink :to="`/trips/${nextTrip.slug}`" class="button-sun">
              See the trip
            </NuxtLink>
            <p class="text-lg">
              {{ countNights(nextTrip) }} nights,
              {{ formatPrice(nextTrip.priceCents) }} per person
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="page pt-16 sm:pt-20">
      <template v-if="orderedTrips.length > 0">
        <div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 class="text-3xl sm:text-4xl">All trips</h2>
          <fieldset class="flex flex-wrap items-center gap-2">
            <legend class="sr-only">Show first</legend>
            <button
              v-for="name in MOOD_NAMES"
              :key="name"
              type="button"
              :aria-pressed="mood === name"
              class="h-11 cursor-pointer rounded-full border border-line px-4 font-semibold hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
              @click="mood = mood === name ? null : name"
            >
              {{ MOODS[name] }}
            </button>
          </fieldset>
        </div>
        <p class="mt-3 text-quiet" role="status">
          {{
            mood
              ? `Best for ${MOODS[mood].toLowerCase()} first`
              : 'Soonest first. Pick what matters to you to change the order.'
          }}
        </p>
        <ul class="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="trip in orderedTrips" :key="trip.id">
            <TripCard :trip="trip" />
          </li>
        </ul>
      </template>
      <template v-else>
        <h1 class="text-4xl">No trips at the moment</h1>
        <p class="mt-3 text-lg text-quiet">
          New dates are on the way. Please look again soon.
        </p>
      </template>
    </section>
  </div>
</template>
