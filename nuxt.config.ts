import tailwindcss from '@tailwindcss/vite';

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/eslint', '@nuxt/fonts'],
  css: ['~/assets/main.css'],
  vite: { plugins: [tailwindcss()] },
  devServer: { port: 3100 },
  runtimeConfig: { apiUrl: '' },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/icon.svg' }],
    },
  },
  fonts: {
    families: [
      { name: 'Bricolage Grotesque', provider: 'google', weights: [700, 800] },
      { name: 'Instrument Sans', provider: 'google', weights: [400, 600] },
    ],
  },
  routeRules: {
    '/travels/**': { redirect: { to: '/', statusCode: 301 } },
  },
  typescript: { strict: true },
  telemetry: false,
});
