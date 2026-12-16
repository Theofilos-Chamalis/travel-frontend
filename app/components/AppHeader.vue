<script setup lang="ts">
import { ShoppingBag } from '@lucide/vue';

const { items } = useCart();
</script>

<template>
  <header class="page flex items-center justify-between py-3">
    <NuxtLink
      to="/"
      class="-mx-1 rounded-md px-1 py-2 font-display text-xl font-extrabold tracking-tight"
    >
      Travel Destinations
    </NuxtLink>
    <NuxtLink
      to="/cart"
      class="-mr-3 flex h-11 items-center gap-2 rounded-full px-3 font-semibold hover:bg-mist"
    >
      <ShoppingBag aria-hidden="true" class="size-5" />
      Cart
      <span
        v-if="items.length > 0"
        class="grid h-6 min-w-6 place-items-center rounded-full bg-sun px-1.5 text-sm"
      >
        {{ items.length }}
      </span>
    </NuxtLink>
  </header>
</template>
