<script setup lang="ts">
import getmacDark from "~/assets/images/sponsors/getmac-dark.svg";
import getmacWhite from "~/assets/images/sponsors/getmac-white.svg";
import type { FeatureName } from "~/components/FeatureIcon.vue";

const localePath = useLocalePath();

// What Clair is, then how you browse with it: one row each on a wide screen.
const features: FeatureName[] = [
  "chromium",
  "fast",
  "private",
  "languages",
  "verticalTabs",
  "spaces",
  "peek",
  "splitView",
];
</script>

<template>
  <main class="flex flex-1 flex-col items-center px-6 pt-8 pb-14 sm:px-8 sm:pt-12 sm:pb-20 xl:px-36">
    <section class="w-full max-w-5xl text-center">
      <h1
        class="text-[clamp(2.25rem,11.2vw,6rem)] leading-[1.05] font-bold tracking-tight motion-safe:animate-rise sm:leading-none sm:tracking-[-0.035em]"
      >
        <i18n-t keypath="home.headline" scope="global">
          <template #break><br /></template>
          <template #mark>
            <mark class="highlight">{{ $t("home.headlineMark") }}</mark>
          </template>
        </i18n-t>
      </h1>
      <i18n-t
        keypath="home.lede"
        tag="p"
        scope="global"
        class="mt-6 text-xl font-medium text-balance text-ink-soft motion-safe:animate-rise motion-safe:[animation-delay:120ms] sm:mt-8 sm:text-2xl"
      >
        <template #stability>
          <NuxtLink
            :to="{ path: localePath('/faqs'), hash: '#why' }"
            class="rounded-sm underline decoration-ink/30 decoration-[0.1em] underline-offset-[0.2em] transition-[text-decoration-color] duration-200 hover:decoration-ink"
            >{{ $t("home.ledeStability") }}</NuxtLink
          >
        </template>
      </i18n-t>
      <div class="mt-9 flex flex-col items-center motion-safe:animate-rise motion-safe:[animation-delay:240ms] sm:mt-9">
        <div class="flex items-center gap-7">
          <DownloadButton id="download" />
          <a
            :href="clair.repo"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex h-15 items-center gap-3 rounded-2xl bg-ink/6 pr-4 pl-5 text-lg font-bold transition duration-300 ease-out-expo hover:bg-ink/10 motion-safe:active:scale-[0.98] max-sm:hidden"
          >
            <UiIcon name="code" class="size-6" />
            {{ $t("home.source") }}
            <span class="ml-0.5 rounded-lg bg-ink px-2 py-1 text-sm tracking-wide text-ground">
              {{ $t("home.license") }}
            </span>
          </a>
        </div>
        <SystemRequirements class="mt-6" />
      </div>
    </section>

    <section
      id="stage"
      class="mt-12 w-full max-w-7xl motion-safe:animate-rise motion-safe:[animation-delay:360ms] sm:mt-12 lg:px-8"
    >
      <HeroStage />
    </section>

    <section aria-labelledby="features-heading" class="mt-20 w-full max-w-6xl sm:mt-24">
      <h2 id="features-heading" class="sr-only">{{ $t("home.featuresHeading") }}</h2>
      <ul class="grid gap-x-8 gap-y-12 sm:grid-cols-2 sm:gap-y-16 lg:grid-cols-4">
        <li v-for="feature in features" :key="feature" class="group flex flex-col items-center text-center">
          <FeatureIcon :name="feature" class="size-14 sm:size-16" />
          <h3 class="mt-5 text-3xl font-bold tracking-tight">{{ $t(`home.features.${feature}.title`) }}</h3>
          <p class="mt-2 max-w-64 text-lg leading-snug font-medium text-ink-soft">
            {{ $t(`home.features.${feature}.body`) }}
          </p>
        </li>
      </ul>
    </section>

    <section class="mt-20 flex flex-col items-center sm:mt-24">
      <DownloadButton />
      <SystemRequirements class="mt-6" />
    </section>

    <!-- The logos are the sponsor's own files, served by the site so that a
         page load never contacts the sponsor. The browser fetches only the
         one that suits the colour scheme. -->
    <section aria-labelledby="sponsors-heading" class="mt-16 flex flex-col items-center sm:mt-20">
      <h2 id="sponsors-heading" class="flex items-center gap-2 text-sm font-bold text-ink-faint">
        <UiIcon name="heart" class="size-5" />
        {{ $t("home.sponsors") }}
      </h2>
      <a
        :href="clair.getmac"
        target="_blank"
        rel="noopener noreferrer"
        class="mt-2 rounded-lg opacity-80 transition duration-300 ease-out-expo hover:opacity-100"
      >
        <picture>
          <source :srcset="getmacWhite" media="(prefers-color-scheme: dark)" />
          <img :src="getmacDark" alt="GetMac" width="1661" height="514" class="h-10 w-auto sm:h-12" />
        </picture>
      </a>
    </section>
  </main>
</template>
