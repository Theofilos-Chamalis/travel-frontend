<script setup lang="ts">
useSeoMeta({ title: 'Photo credits' });
</script>

<template>
  <div class="page max-w-3xl pt-8 sm:pt-14">
    <h1 class="text-4xl sm:text-5xl">Photo credits</h1>
    <p class="mt-4 text-lg text-quiet">
      The photos come from Wikimedia Commons. They were made smaller, and are
      cropped to fit the page.
    </p>
    <ul class="mt-8 border-t border-line">
      <li
        v-for="photo in PHOTOS"
        :key="photo.source"
        class="border-b border-line py-4"
      >
        <p>{{ photo.alt }}</p>
        <p class="mt-1 text-quiet">
          <a
            :href="photo.source"
            class="underline underline-offset-4 hover:text-ink"
          >
            Photo by {{ photo.author }}</a
          >,
          <a
            :href="photo.licenceUrl"
            class="underline underline-offset-4 hover:text-ink"
            >{{ photo.licence }}</a
          >
        </p>
      </li>
    </ul>
  </div>
</template>
