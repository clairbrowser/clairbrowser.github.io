<script setup lang="ts">
const { t } = useI18n();

const title = () => `${t("site.title")} · ${t("privacy.title")}`;
useHead({ title });
useSeoMeta({
  description: () => t("privacy.description"),
  ogTitle: title,
  ogDescription: () => t("privacy.description"),
});
</script>

<template>
  <main class="flex flex-1 justify-center px-6 pt-8 pb-20 sm:px-8 sm:pt-20 sm:pb-28">
    <div class="w-full max-w-3xl">
      <h1
        class="text-[clamp(2.5rem,12vw,3rem)] font-bold tracking-tight hyphens-auto sm:text-8xl sm:tracking-[-0.035em]"
      >
        {{ $t("privacy.title") }}
      </h1>
      <p class="mt-4 flex items-center gap-2.5 text-xl text-ink-faint">
        <UiIcon name="document" class="size-6" />
        {{ $t("privacy.updated") }}
      </p>

      <p class="mt-12 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">{{ $t("privacy.lead") }}</p>
      <p class="mt-5 max-w-2xl text-xl leading-normal text-ink-soft">{{ $t("privacy.detail") }}</p>

      <h2 class="mt-16 text-2xl font-bold">{{ $t("privacy.questions.heading") }}</h2>
      <i18n-t
        keypath="privacy.questions.body"
        tag="p"
        scope="global"
        class="mt-3 max-w-2xl text-xl leading-normal text-ink-soft"
      >
        <template #contact>
          <a :href="`mailto:${clair.feedbackEmail}`" class="text-link">{{ $t("privacy.questions.contact") }}</a>
        </template>
      </i18n-t>
    </div>
  </main>
</template>
