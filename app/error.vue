<script setup lang="ts">
import type { NuxtError } from '#app';

const { error } = defineProps<{ error: NuxtError }>();

const isMissing = error.statusCode === 404;

useSeoMeta({ title: isMissing ? 'Page not found' : 'Something went wrong' });
</script>

<template>
  <div class="page py-24">
    <h1 class="text-4xl sm:text-5xl">
      {{
        isMissing ? 'We have no trip to this address' : 'We hit some weather'
      }}
    </h1>
    <p class="mt-4 max-w-prose text-lg text-quiet">
      {{
        isMissing
          ? 'The page does not exist, or the trip has already left.'
          : 'The page could not be loaded. Please try again in a moment.'
      }}
    </p>
    <button
      type="button"
      class="mt-8 button-sun"
      @click="clearError({ redirect: '/' })"
    >
      See all trips
    </button>
  </div>
</template>
