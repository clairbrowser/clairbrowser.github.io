<!-- The small interface icons, drawn on a 24px grid in one 2.25px round stroke. -->
<script setup lang="ts">
defineProps<{
  name: "faqs" | "code" | "github" | "back" | "mac" | "document" | "lock";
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
    <template v-else-if="name === 'github'">
      <svg x="2" y="2" width="20" height="20" viewBox="0 0 16 16">
        <path
          d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
          fill="currentColor"
          stroke="none"
        />
      </svg>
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
    <template v-else-if="name === 'document'">
      <path d="M8.5 3h5L19 8.5v9a3.5 3.5 0 0 1-3.5 3.5h-7A3.5 3.5 0 0 1 5 17.5v-11A3.5 3.5 0 0 1 8.5 3Z" />
      <path d="M13.5 3v4.5a1 1 0 0 0 1 1H19M9 13h6M9 16.5h4" />
    </template>
  </svg>
</template>
