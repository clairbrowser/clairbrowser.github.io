<!-- Every page closes on the list of languages, then the name, enormous,
     fading into the ground.

     Each language is a plain link to the same page in that language, named in
     that language, so it works without JavaScript and lets the static build
     find every language's pages. A click is remembered (see
     useLanguagePreference), so / opens that language next time.

     data-nosnippet keeps the list out of the description that a search engine
     shows for a page. Google reads it on a div, a span, or a section only. -->
<script setup lang="ts">
const { locale, locales } = useI18n();
const switchLocalePath = useSwitchLocalePath();
const { remember } = useLanguagePreference();
</script>

<template>
  <footer class="flex flex-col items-center overflow-x-clip px-6 sm:px-8">
    <div data-nosnippet class="max-w-3xl">
      <nav aria-labelledby="languages-heading" class="flex flex-col items-center gap-3">
        <h2 id="languages-heading" class="flex items-center gap-2 text-sm font-bold text-ink-faint">
          <UiIcon name="globe" class="size-5" />
          {{ $t("footer.languages") }}
        </h2>
        <ul class="flex flex-wrap justify-center gap-x-1 gap-y-1">
          <li v-for="item in locales" :key="item.code">
            <NuxtLink
              :to="switchLocalePath(item.code)"
              :lang="item.language"
              :hreflang="item.language"
              :aria-current="item.code === locale ? 'page' : undefined"
              class="inline-flex rounded-xl px-3 py-1.5 font-semibold transition duration-300"
              :class="item.code === locale ? 'bg-ink/6 text-ink' : 'text-ink-soft hover:bg-ink/6 hover:text-ink'"
              @click="remember(item.code)"
            >
              {{ item.name }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
    <div
      aria-hidden="true"
      class="ghost pointer-events-none mt-10 h-[0.6em] overflow-hidden text-[clamp(9rem,36vw,34rem)] leading-none font-bold tracking-tighter select-none"
    >
      {{ $t("site.name") }}
    </div>
  </footer>
</template>
