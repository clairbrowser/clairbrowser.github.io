<script setup lang="ts">
const { t } = useI18n();
const localeHead = useLocaleHead();

useHead(() => ({
  htmlAttrs: localeHead.value.htmlAttrs,
  link: localeHead.value.link,
  meta: localeHead.value.meta,
  title: t("site.name"),
}));

useSeoMeta({
  description: () => t("site.description"),
});
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>
