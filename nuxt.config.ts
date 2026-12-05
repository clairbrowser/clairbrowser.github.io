import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxt/eslint", "@nuxtjs/i18n"],

  devtools: { enabled: true },

  // The icon is Clair's own, copied from resources/icon/ in the clair repository.
  app: {
    // Moving between the home page, the FAQs and the privacy policy fades one
    // page out and the next in. The styles are in main.css.
    pageTransition: { name: "page", mode: "out-in" },
    head: {
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "icon", type: "image/png", sizes: "64x64", href: "/favicon.png" },
      ],
    },
  },

  // Tailwind, with the site's palette and type in the stylesheet's @theme.
  css: ["~/assets/css/main.css"],

  compatibilityDate: "2026-12-01",

  // Static files for GitHub Pages. Naming the target here, and not only by
  // running `nuxt generate`, is what lets `nuxt preview` serve the output.
  nitro: {
    preset: "github_pages",
  },

  vite: {
    plugins: [tailwindcss()],
  },

  // Nuxt's own usage telemetry, sent from the machine that builds the site
  telemetry: false,

  // ESLint only lints. Oxfmt is the formatter, so ESLint's stylistic rules stay off.
  eslint: {
    config: {
      stylistic: false,
    },
  },

  // English is at /. A language added to `locales` is served under its own
  // prefix (/ko/, /ja/). GitHub Pages serves files only, so the language is
  // never detected or redirected, and no cookie is set.
  i18n: {
    baseUrl: "https://clairbrowser.com",
    defaultLocale: "en",
    strategy: "prefix_except_default",
    detectBrowserLanguage: false,
    locales: [{ code: "en", language: "en", name: "English", file: "en.json" }],
  },
});
