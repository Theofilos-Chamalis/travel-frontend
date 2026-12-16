<script setup lang="ts">
const { moods } = defineProps<{ moods: Moods }>();
</script>

<template>
  <dl class="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3">
    <template v-for="name in MOOD_NAMES" :key="name">
      <dt>{{ MOODS[name] }}</dt>
      <dd class="h-2.5 overflow-hidden rounded-full bg-mist">
        <span class="sr-only">{{ moods[name] }} out of 100</span>
        <div
          class="h-full rounded-full bg-ink"
          :style="{ width: `${moods[name]}%` }"
        />
      </dd>
    </template>
  </dl>
</template>
