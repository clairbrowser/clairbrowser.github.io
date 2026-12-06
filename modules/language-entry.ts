// The pages at / and at the old unprefixed URLs (/faqs, /privacy), which have
// no language of their own. Each is a small static file whose script sends the
// visitor on, before anything is drawn, to the same page in:
//
// 1. the language they picked last (the `locale` cookie, see
//    app/composables/useLanguagePreference.ts), or else
// 2. the first of their browser's languages the site has, or else
// 3. English.
//
// Without JavaScript, the page goes to English. GitHub Pages serves files only,
// so this is the one place a language can be chosen for a visitor. The files
// are written once Nitro has copied the public assets: under the "prefix"
// strategy the i18n module leaves / out of prerendering, so nothing else
// writes them.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { defineNuxtModule } from "nuxt/kit";
import type { NuxtPage } from "nuxt/schema";
import { matchLanguage } from "../app/utils/language";

interface EntryLocale {
  code: string;
  language: string;
}

const COOKIE = "locale";
const FALLBACK = "en";

// The localized URL of a page: "/" in German is "/de/", "/faqs" is "/de/faqs/".
// The trailing slash is how GitHub Pages serves a folder, so it saves a redirect.
const localized = (code: string, path: string) => `/${code}${path === "/" ? "/" : `${path}/`}`;

function entryPage(path: string, locales: EntryLocale[], baseUrl: string) {
  const script = `(function () {
  var locales = ${JSON.stringify(locales)};
  var match = ${String(matchLanguage)};
  var found = document.cookie.match(/(?:^|;\\s*)${COOKIE}=([^;]*)/);
  var code = null;
  try {
    code = found && decodeURIComponent(found[1]);
  } catch (error) {
    // A cookie that isn't valid percent-encoding counts as no choice.
  }
  if (!locales.some(function (locale) { return locale.code === code; })) {
    code = match(navigator.languages || [navigator.language], locales) || ${JSON.stringify(FALLBACK)};
  }
  var path = ${JSON.stringify(path)};
  location.replace("/" + code + (path === "/" ? "/" : path + "/") + location.search + location.hash);
})();`;

  const alternates = locales
    .map(
      (locale) =>
        `<link rel="alternate" hreflang="${locale.language}" href="${baseUrl}${localized(locale.code, path)}">`,
    )
    .join("\n    ");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Clair Browser</title>
    <script>${script}</script>
    <noscript><meta http-equiv="refresh" content="0; url=${localized(FALLBACK, path)}"></noscript>
    ${alternates}
    <link rel="alternate" hreflang="x-default" href="${baseUrl}${path === "/" ? "/" : `${path}/`}">
    <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  </head>
  <body></body>
</html>
`;
}

export default defineNuxtModule({
  meta: { name: "language-entry" },
  setup(_, nuxt) {
    const i18n = nuxt.options.i18n ?? {};
    const locales: EntryLocale[] = (i18n.locales ?? []).map((locale) =>
      typeof locale === "string"
        ? { code: locale, language: locale }
        : { code: locale.code, language: locale.language ?? locale.code },
    );
    const codes = new Set(locales.map((locale) => locale.code));
    const baseUrl = typeof i18n.baseUrl === "string" ? i18n.baseUrl : "";

    // Every page's path without its language: "/", "/faqs", "/privacy".
    const paths = new Set<string>(["/"]);
    const collect = (pages: NuxtPage[]) => {
      for (const page of pages) {
        const [, first, ...rest] = page.path.split("/");
        const path = first && codes.has(first) ? `/${rest.join("/")}` : page.path;
        if (!path.includes(":")) paths.add(path.replace(/\/$/, "") || "/");
        if (page.children) collect(page.children);
      }
    };
    nuxt.hook("pages:resolved", collect);

    nuxt.hook("nitro:build:public-assets", async (nitro) => {
      for (const path of paths) {
        const dir = join(nitro.options.output.publicDir, path);
        await mkdir(dir, { recursive: true });
        await writeFile(join(dir, "index.html"), entryPage(path, locales, baseUrl));
      }
    });
  },
});
