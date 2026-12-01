<script setup lang="ts">
const { t } = useI18n();
const localeHead = useLocaleHead();
const baseURL = useRuntimeConfig().app.baseURL;

// While the site is published under /prototype/ it asks not to be indexed.
const isPrototype = baseURL !== "/";

useHead(() => ({
  htmlAttrs: localeHead.value.htmlAttrs,
  link: [...(localeHead.value.link ?? []), { rel: "icon", type: "image/svg+xml", href: `${baseURL}favicon.svg` }],
  meta: [
    ...(localeHead.value.meta ?? []),
    { name: "color-scheme", content: "light dark" },
    ...(isPrototype ? [{ name: "robots", content: "noindex, nofollow" }] : []),
  ],
  title: t("site.title"),
}));

useSeoMeta({
  description: () => t("site.description"),
  ogTitle: () => t("site.title"),
  ogDescription: () => t("site.description"),
  ogType: "website",
});
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>
