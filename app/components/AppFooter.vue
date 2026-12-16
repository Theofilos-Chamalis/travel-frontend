<template>
  <footer
    class="page flex flex-wrap justify-between gap-x-8 gap-y-2 py-12 text-sm text-quiet"
  >
    <p>This is a demo. Nothing is really booked and nothing is charged.</p>
    <nav class="flex gap-6" aria-label="About this site">
      <NuxtLink
        to="/credits"
        class="underline underline-offset-4 hover:text-ink"
      >
        Photo credits
      </NuxtLink>
      <a
        href="https://github.com/Theofilos-Chamalis/travel-frontend"
        class="underline underline-offset-4 hover:text-ink"
      >
        Source code
      </a>
    </nav>
  </footer>
</template>
