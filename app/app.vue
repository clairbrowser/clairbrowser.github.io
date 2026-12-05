<script setup lang="ts">
const { t } = useI18n();
const localeHead = useLocaleHead();

// A page sets its own title and description; these are the defaults.
useHead(() => ({
  htmlAttrs: localeHead.value.htmlAttrs,
  link: localeHead.value.link,
  meta: localeHead.value.meta,
  title: t("site.title"),
}));

useSeoMeta({
  description: () => t("site.description"),
});
</script>

<template>
  <NuxtLayout>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </NuxtLayout>
</template>
