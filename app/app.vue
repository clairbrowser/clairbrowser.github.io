<script setup lang="ts">
const { t, defaultLocale } = useI18n();
const localeHead = useLocaleHead();

// Every language's version of a page names the same x-default: the page's URL
// without a language (/faqs/ for /ja/faqs/), which sends a visitor to theirs
// (modules/language-entry.ts). The module would name the English version.
const defaultPrefix = new RegExp(`^(https?://[^/]+)/${defaultLocale}(?=/|$)`);
const links = computed(() =>
  (localeHead.value.link ?? []).map((link) =>
    "hreflang" in link && link.hreflang === "x-default"
      ? { ...link, href: link.href.replace(defaultPrefix, "$1") || "/" }
      : link,
  ),
);

// A page sets its own title and description; these are the defaults.
useHead(() => ({
  htmlAttrs: localeHead.value.htmlAttrs,
  link: links.value,
  meta: localeHead.value.meta,
  title: t("site.title"),
}));

// A link preview shows the same title and description, beside the app icon.
useSeoMeta({
  description: () => t("site.description"),
  ogTitle: () => t("site.title"),
  ogDescription: () => t("site.description"),
  ogSiteName: () => t("site.title"),
  ogType: "website",
  ogImage: "https://clairbrowser.com/icon-512.png",
  ogImageWidth: 512,
  ogImageHeight: 512,
  ogImageAlt: () => t("site.title"),
  twitterCard: "summary",
});
</script>

<template>
  <NuxtLayout>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </NuxtLayout>
</template>
