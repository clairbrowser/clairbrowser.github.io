<!-- The small interface icons, drawn on a 24px grid in one 2.25px round stroke. -->
<script setup lang="ts">
defineProps<{
  name: "faqs" | "code" | "back" | "mac" | "document" | "lock" | "globe";
}>();
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.25"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <template v-if="name === 'faqs'">
      <path
        d="M6.5 4h11A3.5 3.5 0 0 1 21 7.5v6a3.5 3.5 0 0 1-3.5 3.5H12l-4.6 3.6V17h-.9A3.5 3.5 0 0 1 3 13.5v-6A3.5 3.5 0 0 1 6.5 4Z"
        fill="currentColor"
      />
      <path d="M8 9h8M8 12.5h5" stroke="var(--ground)" stroke-width="1.75" />
    </template>
    <template v-else-if="name === 'code'">
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />
    </template>
    <template v-else-if="name === 'back'">
      <path d="m11 6-6 6 6 6M5 12h14" />
    </template>
    <!-- The face macOS uses for the Finder, standing for the Mac -->
    <template v-else-if="name === 'mac'">
      <rect x="3" y="3.5" width="18" height="17" rx="4.5" />
      <path
        d="M12.8 3.5c-1.3 2.8-1.9 5.6-1.9 8.3h2.1M8 8.5V10M16.5 8.5V10M7.5 14.5c1.4 1.3 2.9 1.9 4.5 1.9s3.1-.6 4.5-1.9"
        stroke-width="1.75"
      />
    </template>
    <template v-else-if="name === 'lock'">
      <rect x="4.5" y="10.5" width="15" height="10" rx="3" fill="currentColor" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </template>
    <template v-else-if="name === 'globe'">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c-2.4 2.5-3.6 5.5-3.6 9s1.2 6.5 3.6 9c2.4-2.5 3.6-5.5 3.6-9S14.4 5.5 12 3Z" />
    </template>
    <template v-else-if="name === 'document'">
      <path d="M8.5 3h5L19 8.5v9a3.5 3.5 0 0 1-3.5 3.5h-7A3.5 3.5 0 0 1 5 17.5v-11A3.5 3.5 0 0 1 8.5 3Z" />
      <path d="M13.5 3v4.5a1 1 0 0 0 1 1H19M9 13h6M9 16.5h4" />
    </template>
  </svg>
</template>
