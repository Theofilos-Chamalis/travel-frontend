<script setup lang="ts">
const {
  slug,
  sizes,
  eager = false,
} = defineProps<{ slug: string; sizes: string; eager?: boolean }>();

const photo = computed(() => PHOTOS[slug]);
</script>

<template>
  <img
    v-if="photo"
    :src="`/trips/${slug}-800.webp`"
    :srcset="`/trips/${slug}-800.webp 800w, /trips/${slug}-1920.webp 1920w`"
    :sizes="sizes"
    :alt="photo.alt"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : 'auto'"
    class="bg-mist object-cover"
  />
  <div v-else class="bg-linear-to-br from-ink to-quiet" />
</template>
