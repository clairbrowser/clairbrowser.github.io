<!-- The header stays at the top of the window. Under the pointer, the logo
     turns into a home icon. -->
<script setup lang="ts">
import type { Locale } from "vue-i18n";

const route = useRoute();
const localePath = useLocalePath();
const switchLocalePath = useSwitchLocalePath();
const { t, locale, locales, loadLocaleMessages } = useI18n();
const { preferred, remember } = useLanguagePreference();

// When the page is in another language than the visitor's, a link offers
// theirs, worded in theirs. Its strings are loaded first, so it appears only
// once it can be read. On a wide window it reads as a sentence ("Switch to
// English"); on a narrower one, the globe and the language's own name; on the
// narrowest phones, the globe alone, with the sentence as its label.
const offer = ref<{ code: Locale; language: string; name: string; label: string }>();
watch(
  [preferred, locale],
  async ([code, current]) => {
    const target = locales.value.find((item) => item.code === code);
    if (!code || code === current || !target) {
      offer.value = undefined;
      return;
    }
    await loadLocaleMessages(code);
    if (preferred.value !== code || locale.value === code) return;
    offer.value = {
      code,
      language: target.language ?? code,
      // Narrower windows show only the language's name, without its region.
      name: (target.name ?? code).replace(/\s*\(.*\)$/, ""),
      label: t("nav.switchTo", {}, { locale: code }),
    };
  },
  { immediate: true },
);

const isHome = computed(() => route.path.replace(/\/$/, "") === localePath("/").replace(/\/$/, ""));

// Once the page has scrolled, the header takes a backdrop and a hairline.
const scrolled = ref(false);
function onScroll() {
  scrolled.value = window.scrollY > 8;
}
onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));
</script>

<template>
  <header
    class="sticky top-0 z-40 flex justify-center px-6 py-3 transition duration-300 sm:px-8 sm:py-4"
    :class="
      scrolled
        ? 'bg-ground/80 shadow-[0_1px_0_0_rgb(0_0_0/0.06)] backdrop-blur-xl dark:shadow-[0_1px_0_0_rgb(255_255_255/0.08)]'
        : ''
    "
  >
    <div class="flex min-h-14 w-full max-w-[112rem] items-center justify-between">
      <div class="flex shrink-0 items-center gap-1">
        <NuxtLink
          :to="localePath('/')"
          :aria-label="isHome ? $t('nav.home') : $t('nav.back')"
          class="group -m-1.5 flex shrink-0 items-center gap-3 rounded-2xl p-1.5"
        >
          <span class="relative size-10 overflow-hidden rounded-[0.5625rem]">
            <ClairLogo
              class="size-10 transition duration-300 ease-out-expo group-hover:-translate-x-full group-hover:scale-x-50 group-hover:scale-y-75 group-hover:opacity-0 group-focus-visible:-translate-x-full group-focus-visible:scale-x-50 group-focus-visible:scale-y-75 group-focus-visible:opacity-0"
            />
            <UiIcon
              name="home"
              class="absolute inset-1 size-8 origin-right translate-x-2 scale-50 opacity-0 blur-xs transition duration-300 ease-out-expo group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-100 group-hover:blur-none group-focus-visible:translate-x-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 group-focus-visible:blur-none"
            />
          </span>
          <span class="text-2xl font-bold">{{ $t("site.name") }}</span>
        </NuxtLink>
        <!-- Clair is in beta. The label sits like a superscript on the name and
           leads to the FAQs, which open with when Clair 1.0 launches. -->
        <NuxtLink
          :to="localePath('/faqs')"
          class="mb-4 shrink-0 rounded-md bg-ink/6 px-1.5 py-0.5 text-xs font-bold tracking-wide text-ink-soft transition duration-300 hover:bg-ink/10"
        >
          {{ $t("nav.beta") }}
        </NuxtLink>
      </div>

      <nav :aria-label="$t('nav.label')" class="flex min-w-0 items-center sm:gap-1.5">
        <Transition
          enter-from-class="opacity-0 blur-xs"
          enter-active-class="transition duration-500 ease-out-expo"
          leave-to-class="opacity-0"
          leave-active-class="transition duration-200"
        >
          <NuxtLink
            v-if="offer"
            :to="switchLocalePath(offer.code)"
            :lang="offer.language"
            :hreflang="offer.language"
            :aria-label="offer.label"
            class="inline-flex h-15 min-w-0 items-center gap-2.5 rounded-2xl px-3 text-lg font-bold whitespace-nowrap transition duration-300 hover:bg-ink/6 sm:px-5"
            @click="remember(offer.code)"
          >
            <UiIcon name="globe" class="size-6 shrink-0" />
            <span class="truncate max-[22.5rem]:hidden lg:hidden">{{ offer.name }}</span>
            <span class="max-lg:hidden">{{ offer.label }}</span>
          </NuxtLink>
        </Transition>
        <NuxtLink
          :to="localePath('/faqs')"
          :aria-label="$t('nav.faqs')"
          class="group inline-flex h-15 items-center gap-2.5 rounded-2xl px-5 text-lg font-bold whitespace-nowrap transition duration-300 hover:bg-ink/6 max-lg:bg-ink/6"
        >
          <UiIcon name="faqs" class="size-6" />
          <span class="max-lg:hidden">{{ $t("nav.faqs") }}</span>
        </NuxtLink>
        <DownloadButton variant="tinted" class="max-md:hidden md:ml-3.5" />
      </nav>
    </div>
  </header>
</template>
