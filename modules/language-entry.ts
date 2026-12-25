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
//
// The module also writes /sitemap.xml, which public/robots.txt names, because it
// knows every page and every language. It lists the pages in each language, and
// not the ones above, which only send a visitor on.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { defineNuxtModule } from "nuxt/kit";
import type { NuxtPage } from "nuxt/schema";
import { matchLanguage } from "../app/utils/language";
import en from "../i18n/locales/en.json";

interface EntryLocale {
  code: string;
  language: string;
}

const COOKIE = "locale";
const FALLBACK = "en";

// The localized URL of a page: "/" in German is "/de/", "/faqs" is "/de/faqs/".
// The trailing slash is how GitHub Pages serves a folder, so it saves a redirect.
const localized = (code: string, path: string) => `/${code}${path === "/" ? "/" : `${path}/`}`;

// A page's title and description, in English, for search engines and link
// previews, which read the page without running its script: "/" is the site's,
// and "/faqs" the FAQs'.
function describe(path: string) {
  const page = { "/faqs": en.faqs, "/privacy": en.privacy }[path];
  return page
    ? { title: `${en.site.title} · ${page.title}`, description: page.description }
    : { title: en.site.title, description: en.site.description };
}

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function entryPage(path: string, locales: EntryLocale[], baseUrl: string) {
  const { title, description } = describe(path);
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
    <title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}">
    <meta property="og:title" content="${escape(title)}">
    <meta property="og:description" content="${escape(description)}">
    <meta property="og:site_name" content="${escape(en.site.title)}">
    <meta property="og:type" content="website">
    <meta property="og:url" content="${baseUrl}${path === "/" ? "/" : `${path}/`}">
    <meta property="og:image" content="${baseUrl}/icon-512.png">
    <meta property="og:image:width" content="512">
    <meta property="og:image:height" content="512">
    <meta property="og:image:alt" content="${escape(en.site.title)}">
    <meta name="twitter:card" content="summary">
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

// Every page in every language, by its canonical URL. The pages name each
// other's languages themselves (hreflang), so the sitemap doesn't repeat them.
function sitemap(paths: Iterable<string>, locales: EntryLocale[], baseUrl: string) {
  const urls = [...paths].flatMap((path) =>
    locales.map((locale) => `  <url><loc>${baseUrl}${localized(locale.code, path)}</loc></url>`),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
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
      const { publicDir } = nitro.options.output;
      for (const path of paths) {
        const dir = join(publicDir, path);
        await mkdir(dir, { recursive: true });
        await writeFile(join(dir, "index.html"), entryPage(path, locales, baseUrl));
      }
      await writeFile(join(publicDir, "sitemap.xml"), sitemap(paths, locales, baseUrl));
    });
  },
});
