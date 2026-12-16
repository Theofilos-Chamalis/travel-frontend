<script setup lang="ts">
useSeoMeta({
  titleTemplate: (title) =>
    title ? `${title} | Travel Destinations` : 'Travel Destinations',
  description:
    'Small-group trips with a fixed date, a fixed price and a handful of seats.',
  ogSiteName: 'Travel Destinations',
  ogImage: '/trips/iceland-northern-lights-1920.webp',
  twitterCard: 'summary_large_image',
});
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <NuxtRouteAnnouncer />
    <AppHeader />
    <main class="grow">
      <NuxtPage />
    </main>
    <AppFooter />
  </div>
</template>
