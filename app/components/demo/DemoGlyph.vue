<!-- The symbols in the drawn window: Clair's own interface symbols, drawn after
     the SF Symbols the app uses, on a 24px grid in one 2px round stroke. They
     belong to the window, not to the site's own icon sets. -->
<script setup lang="ts">
defineProps<{
  name:
    | "sidebar"
    | "back"
    | "forward"
    | "reload"
    | "link"
    | "controls"
    | "plus"
    | "close"
    | "search"
    | "globe"
    | "downloads"
    | "down"
    | "split"
    | "tray";
}>();
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <!-- sidebar.left -->
    <template v-if="name === 'sidebar'">
      <rect x="3" y="4.5" width="18" height="15" rx="4" />
      <path d="M9.25 4.5v15" />
    </template>
    <!-- arrow.left -->
    <path v-else-if="name === 'back'" d="M19 12H5m6-6-6 6 6 6" />
    <!-- arrow.right -->
    <path v-else-if="name === 'forward'" d="M5 12h14m-6-6 6 6-6 6" />
    <!-- arrow.clockwise -->
    <template v-else-if="name === 'reload'">
      <path d="M20 12a8 8 0 1 1-8-8c2.24 0 4.38.9 5.99 2.44L20 8.5" />
      <path d="M20 4v4.5h-4.5" />
    </template>
    <!-- link -->
    <template v-else-if="name === 'link'">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </template>
    <!-- slider.horizontal.2.square -->
    <template v-else-if="name === 'controls'">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke-width="1.75" />
      <path d="M7.5 9.25h9M7.5 14.75h9" stroke-width="1.75" />
      <circle cx="10" cy="9.25" r="1.75" fill="currentColor" stroke="none" />
      <circle cx="14" cy="14.75" r="1.75" fill="currentColor" stroke="none" />
    </template>
    <!-- plus -->
    <path v-else-if="name === 'plus'" d="M12 5v14M5 12h14" />
    <!-- xmark -->
    <path v-else-if="name === 'close'" d="m6.5 6.5 11 11m0-11-11 11" />
    <!-- magnifyingglass -->
    <template v-else-if="name === 'search'">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </template>
    <!-- globe -->
    <template v-else-if="name === 'globe'">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c-2.4 2.5-3.6 5.5-3.6 9s1.2 6.5 3.6 9c2.4-2.5 3.6-5.5 3.6-9S14.4 5.5 12 3Z" />
    </template>
    <!-- arrow.down.circle -->
    <template v-else-if="name === 'downloads'">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v8.5m-3.5-3.5 3.5 3.5 3.5-3.5" />
    </template>
    <!-- arrow.down -->
    <path v-else-if="name === 'down'" d="M12 5v14m-6-6 6 6 6-6" />
    <!-- square.split.2x1 -->
    <template v-else-if="name === 'split'">
      <rect x="3" y="5" width="18" height="14" rx="3.5" />
      <path d="M12 5v14" />
    </template>
    <!-- The site's own download arrow and tray, on the small pages -->
    <path
      v-else-if="name === 'tray'"
      d="M12 4v10m0 0-4-4m4 4 4-4M5 16v1.5A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5V16"
    />
  </svg>
</template>
