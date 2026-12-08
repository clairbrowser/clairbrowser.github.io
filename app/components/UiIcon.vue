<!-- The small interface icons, drawn on a 24px grid in one 2.25px round stroke. -->
<script setup lang="ts">
defineProps<{
  name: "faqs" | "code" | "home" | "mac" | "document" | "lock" | "globe" | "heart" | "pause" | "play" | "replay";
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
    <!-- Under the pointer of a group, the bubble tips up and its two lines are
         written again, one after the other; leaving runs it all backwards. -->
    <g
      v-if="name === 'faqs'"
      class="icon-part motion-safe:group-hover:-translate-y-px motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-8"
    >
      <path
        d="M6.5 4h11A3.5 3.5 0 0 1 21 7.5v6a3.5 3.5 0 0 1-3.5 3.5H12l-4.6 3.6V17h-.9A3.5 3.5 0 0 1 3 13.5v-6A3.5 3.5 0 0 1 6.5 4Z"
        fill="currentColor"
      />
      <g stroke="var(--ground)" stroke-width="1.75">
        <path
          d="M8 9h8"
          pathLength="1"
          stroke-dasharray="1 1"
          class="stroke-draw delay-120 motion-safe:group-hover:delay-0 motion-safe:group-hover:[stroke-dashoffset:-2]"
        />
        <path
          d="M8 12.5h5"
          pathLength="1"
          stroke-dasharray="1 1"
          class="stroke-draw motion-safe:group-hover:delay-120 motion-safe:group-hover:[stroke-dashoffset:-2]"
        />
      </g>
    </g>
    <template v-else-if="name === 'code'">
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />
    </template>
    <!-- After SF Symbols' house.fill: an overhanging roof, a chimney, and a door -->
    <template v-else-if="name === 'home'">
      <rect x="15.75" y="4.25" width="2.5" height="5" rx="0.6" fill="currentColor" stroke="none" />
      <path d="M5 10.2 12 4.3l7 5.9V18a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3Z" fill="currentColor" stroke="none" />
      <path d="M2.5 11.5 12 3.5l9.5 8" />
      <path d="M10 21v-4.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V21Z" fill="var(--ground)" stroke="none" />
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
    <template v-else-if="name === 'heart'">
      <path d="M12 20.5s-8.5-5-8.5-11A4.75 4.75 0 0 1 12 6.8a4.75 4.75 0 0 1 8.5 2.7c0 6-8.5 11-8.5 11Z" />
    </template>
    <template v-else-if="name === 'pause'">
      <rect x="6.5" y="5.5" width="3.5" height="13" rx="1.25" fill="currentColor" />
      <rect x="14" y="5.5" width="3.5" height="13" rx="1.25" fill="currentColor" />
    </template>
    <!-- Under the pointer of a group, the triangle grows where it is. -->
    <template v-else-if="name === 'play'">
      <path d="M8.5 6v12l9.5-6Z" fill="currentColor" class="icon-part motion-safe:group-hover:scale-115" />
    </template>
    <!-- Under the pointer of a group, the arrow winds back a quarter turn. -->
    <g v-else-if="name === 'replay'" class="icon-part motion-safe:group-hover:-rotate-90">
      <path d="M3.5 12a8.5 8.5 0 1 0 8.5-8.5c-2.4 0-4.65.95-6.37 2.59L3.5 8.25" />
      <path d="M3.5 3.5v4.75h4.75" />
    </g>
    <template v-else-if="name === 'document'">
      <path d="M8.5 3h5L19 8.5v9a3.5 3.5 0 0 1-3.5 3.5h-7A3.5 3.5 0 0 1 5 17.5v-11A3.5 3.5 0 0 1 8.5 3Z" />
      <path d="M13.5 3v4.5a1 1 0 0 0 1 1H19M9 13h6M9 16.5h4" />
    </template>
  </svg>
</template>
