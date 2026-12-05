<!-- One question, closed until it is opened. It is a native <details>, so it
     works without JavaScript and a browser's find-in-page opens it. Every
     question shares one name, so opening one closes the other. -->
<script setup lang="ts">
// `icon` names an icon shown at the far end of the question.
defineProps<{ question: string; icon?: "lock" }>();
</script>

<template>
  <details name="faq" class="faq group border-b-2 border-ink/8 last:border-b-0">
    <summary
      class="flex cursor-pointer list-none items-start gap-4 rounded-xl pt-6 pb-7 select-none [&::-webkit-details-marker]:hidden"
    >
      <span class="flex h-8 shrink-0 items-center text-ink-faint transition-colors duration-300 group-open:text-ink">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.25"
          stroke-linecap="round"
          aria-hidden="true"
          class="size-6"
        >
          <path d="M5 12h14" />
          <path
            d="M12 5v14"
            class="origin-center transition-transform duration-500 ease-out-expo group-open:rotate-90"
          />
        </svg>
      </span>
      <h2 class="grow text-2xl font-bold">{{ question }}</h2>
      <span v-if="icon" class="flex h-8 shrink-0 items-center pr-1.5 text-ink-faint">
        <UiIcon :name="icon" class="size-6" />
      </span>
    </summary>
    <div class="max-w-[44.5rem] space-y-3 pb-8 pl-10 text-xl leading-normal text-ink-soft">
      <slot />
    </div>
  </details>
</template>
