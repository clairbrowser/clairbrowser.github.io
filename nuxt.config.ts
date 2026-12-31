import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxt/eslint", "@nuxtjs/i18n"],

  devtools: { enabled: true },

  // The icon is Clair's own, copied from resources/icon/ in the clair repository.
  app: {
    // Moving between the home page, the FAQs, and the privacy policy fades one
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

  // modules/ runs in Node at build time.
  typescript: {
    nodeTsConfig: { compilerOptions: { types: ["node"] } },
  },

  // Nuxt's own usage telemetry, sent from the machine that builds the site
  telemetry: false,

  // ESLint only lints. Oxfmt is the formatter, so ESLint's stylistic rules stay off.
  eslint: {
    config: {
      stylistic: false,
    },
  },

  // Every language is served under its own prefix (/en/, /ko/, /zh-hans/), so
  // a link always opens in its own language. / has no language: the page that
  // modules/language-entry.ts writes there sends a visitor to the one they
  // picked last, or else their browser's. The module's own detection stays off,
  // because it would write its cookie whenever a link opened another language;
  // the site remembers only a click (app/composables/useLanguagePreference.ts).
  i18n: {
    baseUrl: "https://clairbrowser.com",
    defaultLocale: "en",
    strategy: "prefix",
    // GitHub Pages serves each page as a folder (/ja/faqs/index.html) and
    // answers /ja/faqs with a redirect to /ja/faqs/, so links and canonicals
    // end in a slash.
    trailingSlash: true,
    detectBrowserLanguage: false,
    // Clair's own languages, as listed in docs/native-window.md in the clair
    // repository. `code` is the URL prefix, `language` the BCP 47 tag that
    // <html lang> and hreflang carry, and `name` is the language's own name,
    // as the language list in the footer shows it.
    locales: [
      { code: "en", language: "en", name: "English", file: "en.json" },
      { code: "id", language: "id", name: "Bahasa Indonesia", file: "id.json" },
      { code: "de", language: "de", name: "Deutsch", file: "de.json" },
      { code: "es", language: "es", name: "Español", file: "es.json" },
      { code: "fr", language: "fr", name: "Français", file: "fr.json" },
      { code: "it", language: "it", name: "Italiano", file: "it.json" },
      { code: "nl", language: "nl", name: "Nederlands", file: "nl.json" },
      { code: "pl", language: "pl", name: "Polski", file: "pl.json" },
      { code: "pt-br", language: "pt-BR", name: "Português (Brasil)", file: "pt-br.json" },
      { code: "vi", language: "vi", name: "Tiếng Việt", file: "vi.json" },
      { code: "tr", language: "tr", name: "Türkçe", file: "tr.json" },
      { code: "ru", language: "ru", name: "Русский", file: "ru.json" },
      { code: "uk", language: "uk", name: "Українська", file: "uk.json" },
      { code: "ja", language: "ja", name: "日本語", file: "ja.json" },
      { code: "ko", language: "ko", name: "한국어", file: "ko.json" },
      { code: "zh-hans", language: "zh-Hans", name: "简体中文", file: "zh-hans.json" },
      { code: "zh-hant", language: "zh-Hant", name: "繁體中文", file: "zh-hant.json" },
    ],
  },
});
