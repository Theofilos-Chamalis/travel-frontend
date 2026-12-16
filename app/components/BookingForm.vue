<script setup lang="ts">
import { Minus, Plus } from '@lucide/vue';

const { trip } = defineProps<{ trip: Trip }>();
const { add } = useCart();

const email = ref('');
const seats = ref(1);
const problem = ref('');
const isSending = ref(false);

const mostSeats = computed(() => Math.min(MAX_SEATS, trip.seatsAvailable));

const book = async () => {
  problem.value = '';
  isSending.value = true;
  try {
    const booking = await $fetch<Booking>('/api/bookings', {
      method: 'POST',
      body: {
        destinationId: trip.id,
        email: email.value,
        seats: seats.value,
      } satisfies BookingRequest,
    });
    add(booking, trip);
    await navigateTo('/cart');
  } catch (error) {
    problem.value = errorMessage(error);
  } finally {
    isSending.value = false;
  }
};
</script>

<template>
  <div class="rounded-2xl bg-mist p-6 sm:p-8">
    <p class="font-display text-3xl font-extrabold tracking-tight">
      {{ formatPrice(trip.priceCents) }}
      <span class="font-sans text-base font-normal tracking-normal text-quiet">
        per person
      </span>
    </p>
    <p class="mt-1"><SeatsLeft :seats="trip.seatsAvailable" /></p>

    <form v-if="mostSeats > 0" class="mt-6" @submit.prevent="book">
      <div class="flex items-center justify-between">
        <span id="seats-label" class="font-semibold">Seats</span>
        <div
          role="group"
          aria-labelledby="seats-label"
          class="flex items-center gap-1"
        >
          <button
            type="button"
            aria-label="One seat less"
            :disabled="seats <= 1"
            class="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-paper hover:border-ink disabled:cursor-default disabled:opacity-40"
            @click="seats -= 1"
          >
            <Minus aria-hidden="true" class="size-4" />
          </button>
          <output class="w-10 text-center text-lg font-semibold tabular-nums">
            {{ seats }}
          </output>
          <button
            type="button"
            aria-label="One seat more"
            :disabled="seats >= mostSeats"
            class="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-paper hover:border-ink disabled:cursor-default disabled:opacity-40"
            @click="seats += 1"
          >
            <Plus aria-hidden="true" class="size-4" />
          </button>
        </div>
      </div>

      <label for="email" class="mt-5 block font-semibold">Email</label>
      <input
        id="email"
        v-model="email"
        type="email"
        autocomplete="email"
        required
        maxlength="256"
        class="mt-2 h-12 w-full rounded-xl border border-quiet bg-paper px-4"
      />

      <p v-if="problem" role="alert" class="mt-4 font-semibold text-alert">
        {{ problem }}
      </p>

      <button
        type="submit"
        :disabled="isSending"
        class="mt-6 button-sun w-full"
      >
        Hold {{ formatSeats(seats) }} for
        {{ formatPrice(seats * trip.priceCents) }}
      </button>
      <p class="mt-3 text-sm text-quiet">
        We keep the seats for you for 15 minutes. You confirm in the cart.
      </p>
    </form>
  </div>
</template>
