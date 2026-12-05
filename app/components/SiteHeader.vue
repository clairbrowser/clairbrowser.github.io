<!-- The header stays at the top of the window. Away from the home page, the
     logo turns into a back arrow under the pointer. -->
<script setup lang="ts">
const route = useRoute();
const localePath = useLocalePath();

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
      <NuxtLink
        :to="localePath('/')"
        :aria-label="isHome ? $t('nav.home') : $t('nav.back')"
        class="group -m-1.5 flex items-center gap-3 rounded-2xl p-1.5"
      >
        <span class="relative size-10 overflow-hidden rounded-[0.5625rem]">
          <img
            src="/images/logo.svg"
            alt=""
            width="40"
            height="40"
            class="size-10 transition duration-300 ease-out-expo"
            :class="
              isHome
                ? ''
                : 'group-hover:-translate-x-full group-hover:scale-x-50 group-hover:scale-y-75 group-hover:opacity-0 group-focus-visible:-translate-x-full group-focus-visible:scale-x-50 group-focus-visible:scale-y-75 group-focus-visible:opacity-0'
            "
          />
          <UiIcon
            v-if="!isHome"
            name="back"
            class="absolute inset-1 size-8 origin-right translate-x-2 scale-50 opacity-0 blur-xs transition duration-300 ease-out-expo group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-100 group-hover:blur-none group-focus-visible:translate-x-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 group-focus-visible:blur-none"
          />
        </span>
        <span class="text-2xl font-bold">{{ $t("site.name") }}</span>
      </NuxtLink>

      <nav :aria-label="$t('nav.label')" class="flex items-center sm:gap-1.5">
        <NuxtLink
          :to="localePath('/faqs')"
          :aria-label="$t('nav.faqs')"
          class="inline-flex h-15 items-center gap-2.5 rounded-2xl px-5 text-lg font-bold transition duration-300 hover:bg-ink/6 max-sm:bg-ink/6"
        >
          <UiIcon name="faqs" class="size-6" />
          <span class="max-sm:hidden">{{ $t("nav.faqs") }}</span>
        </NuxtLink>
        <a
          :href="clair.repo"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex h-15 items-center gap-2.5 rounded-2xl px-5 text-lg font-bold transition duration-300 hover:bg-ink/6 max-lg:hidden"
        >
          <UiIcon name="github" class="size-6" />
          {{ $t("nav.source") }}
        </a>
        <DownloadButton variant="tinted" class="max-sm:hidden sm:ml-3.5" />
      </nav>
    </div>
  </header>
</template>
