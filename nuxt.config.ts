// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [
      tailwindcss(),
    ],
    server: {
      // allow Netlify preview + local dev
      allowedHosts: [
        'localhost',
        '127.0.0.1',
        'devserver-preview--movintagewatches.netlify.app', // your exact preview host
        '.netlify.app' // wildcard for any Netlify preview domains
      ]
    }
  },
  experimental: { appManifest: false },
  modules: ["nuxt-icon", "@nuxt/image"],
  compatibilityDate: "2024-12-18",
});
