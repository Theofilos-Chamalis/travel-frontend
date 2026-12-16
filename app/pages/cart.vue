<script setup lang="ts">
import { Check, X } from '@lucide/vue';
import { useIntervalFn, useNow } from '@vueuse/core';

const { items, total, remove } = useCart();
const now = useNow({ scheduler: (update) => useIntervalFn(update, 1000) });

const confirmed = ref<CartItem[]>([]);
const problems = ref<Record<string, string>>({});
const isConfirming = ref(false);

useSeoMeta({ title: 'Cart', robots: 'noindex' });

const timeLeft = ({ expiresAt }: CartItem): string => {
  const seconds = Math.ceil(
    (Date.parse(expiresAt) - now.value.getTime()) / 1000,
  );
  if (seconds <= 0) {
    return 'The hold has ended, please book again';
  }
  const minutes = Math.floor(seconds / 60);
  return `Held for ${minutes}:${String(seconds % 60).padStart(2, '0')}`;
};

const confirmAll = async () => {
  isConfirming.value = true;
  problems.value = {};
  for (const item of items.value) {
    try {
      await $fetch(`/api/bookings/${item.id}/confirm`, { method: 'POST' });
      confirmed.value.push(item);
      remove(item.id);
    } catch (error) {
      problems.value[item.id] = errorMessage(error);
    }
  }
  isConfirming.value = false;
};

const cancel = async ({ id }: CartItem) => {
  remove(id);
  await $fetch(`/api/bookings/${id}`, { method: 'DELETE' }).catch(
    () => undefined,
  );
};
</script>

<template>
  <div class="page max-w-3xl pt-8 sm:pt-14">
    <section v-if="confirmed.length > 0" role="status" class="mb-12">
      <h1 class="text-4xl sm:text-5xl">You're going</h1>
      <ul class="mt-6 space-y-3">
        <li
          v-for="item in confirmed"
          :key="item.id"
          class="flex items-center gap-3 text-lg"
        >
          <span
            class="grid size-7 shrink-0 place-items-center rounded-full bg-sun"
          >
            <Check aria-hidden="true" class="size-4" />
          </span>
          {{ item.tripName }}, {{ formatSeats(item.seats) }}
        </li>
      </ul>
    </section>

    <template v-if="items.length > 0">
      <component :is="confirmed.length > 0 ? 'h2' : 'h1'" class="text-4xl">
        {{ confirmed.length > 0 ? 'Still in your cart' : 'Your cart' }}
      </component>
      <ul class="mt-8 border-t border-line">
        <li
          v-for="item in items"
          :key="item.id"
          class="flex items-center gap-4 border-b border-line py-5 sm:gap-6"
        >
          <TripPhoto
            :slug="item.slug"
            sizes="112px"
            class="aspect-square w-20 shrink-0 rounded-xl sm:w-28"
          />
          <div class="min-w-0 grow">
            <NuxtLink
              :to="`/trips/${item.slug}`"
              class="text-lg leading-snug font-semibold underline-offset-4 hover:underline"
            >
              {{ item.tripName }}
            </NuxtLink>
            <p class="mt-1">
              {{ formatSeats(item.seats) }}, {{ formatPrice(item.totalCents) }}
            </p>
            <p v-if="problems[item.id]" role="alert" class="mt-1 text-alert">
              {{ problems[item.id] }}
            </p>
            <p v-else class="mt-1 text-quiet tabular-nums">
              {{ timeLeft(item) }}
            </p>
          </div>
          <button
            type="button"
            :aria-label="`Remove ${item.tripName}`"
            class="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-mist"
            @click="cancel(item)"
          >
            <X aria-hidden="true" class="size-5" />
          </button>
        </li>
      </ul>
      <div class="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p class="text-xl">
          Total <strong class="font-semibold">{{ formatPrice(total) }}</strong>
        </p>
        <button
          type="button"
          :disabled="isConfirming"
          class="button-sun"
          @click="confirmAll"
        >
          {{ items.length === 1 ? 'Confirm booking' : 'Confirm bookings' }}
        </button>
      </div>
    </template>

    <template v-else>
      <h1 v-if="confirmed.length === 0" class="text-4xl sm:text-5xl">
        Your cart is empty
      </h1>
      <p v-if="confirmed.length === 0" class="mt-3 text-lg text-quiet">
        Seats you hold stay here for 15 minutes.
      </p>
      <NuxtLink to="/" class="mt-8 button-line">See all trips</NuxtLink>
    </template>
  </div>
</template>
