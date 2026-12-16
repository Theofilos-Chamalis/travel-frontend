<script setup lang="ts">
const FEW_SEATS = 3;

const { seats } = defineProps<{ seats: number }>();
</script>

<template>
  <span v-if="seats === 0" class="text-quiet">Sold out</span>
  <span
    v-else
    :class="seats <= FEW_SEATS ? 'font-semibold text-alert' : 'text-quiet'"
  >
    {{ formatSeats(seats) }} left
  </span>
</template>
