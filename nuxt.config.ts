import { defineNuxtConfig } from "nuxt/config";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },

  // Performance optimizations
  experimental: {
    payloadExtraction: false,
    viewTransition: true,
  },

  modules: [
    "@nuxtjs/tailwindcss",
    "@vueuse/nuxt",
    "@pinia/nuxt",
    "shadcn-nuxt",
  ],

  shadcn: {
    prefix: "",
    componentDir: "./components/ui",
  },

  css: ["~/assets/css/main.css"],

  typescript: {
    strict: true,
    typeCheck: false,
  },

  // Image optimization
  nitro: {
    compressPublicAssets: true,
  },

  // Route rules for performance
  routeRules: {
    "/": { prerender: true, headers: { "cache-control": "s-maxage=300" } },
  },

  app: {
    head: {
      title: "Tropian",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap",
        },
        { rel: "preload", href: "/images/logo.svg", as: "image" },
        { rel: "preload", href: "/images/hero-mask.svg", as: "image" },
      ],
    },
  },
});
