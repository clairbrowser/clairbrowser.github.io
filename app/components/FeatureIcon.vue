<!-- The eight feature icons, drawn on a 48px grid in one 3.5px round stroke.
     Each acts out its feature when its "group" ancestor is under the pointer,
     and keeps still under Reduce Motion. -->
<script setup lang="ts">
export type FeatureName =
  | "chromium"
  | "fast"
  | "private"
  | "languages"
  | "verticalTabs"
  | "spaces"
  | "peek"
  | "splitView";

defineProps<{ name: FeatureName }>();
</script>

<template>
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    stroke-width="3.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    class="overflow-visible"
  >
    <!-- Chromium's mark, drawn in line, which turns a third of the way round.
         The outer ring is in the group so that it turns about the centre. -->
    <template v-if="name === 'chromium'">
      <g class="icon-part motion-safe:group-hover:rotate-120">
        <circle cx="24" cy="24" r="19" />
        <circle cx="24" cy="24" r="7.5" />
        <path d="M24 16.5h17.46M30.5 27.75l-8.73 15.12M17.5 27.75 8.77 12.63" />
      </g>
    </template>

    <!-- A bolt, which strikes -->
    <template v-else-if="name === 'fast'">
      <path
        d="M27 5 10 27h11l-2 16 19-23H26.5L27 5Z"
        fill="currentColor"
        class="icon-part motion-safe:group-hover:translate-y-[2px] motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-6"
      />
    </template>

    <!-- An eye, struck through. The stroke draws back to show the eye, and
         is drawn again when the pointer leaves. -->
    <template v-else-if="name === 'private'">
      <path d="M4 24s7-13 20-13 20 13 20 13-7 13-20 13S4 24 4 24Z" />
      <circle cx="24" cy="24" r="5" fill="currentColor" />
      <path
        d="M9 6 39 42"
        pathLength="1"
        stroke="var(--ground)"
        stroke-width="10"
        stroke-dasharray="1 1"
        class="stroke-draw motion-safe:group-hover:[stroke-dashoffset:1]"
      />
      <path
        d="M9 6 39 42"
        pathLength="1"
        stroke-dasharray="1 1"
        class="stroke-draw motion-safe:group-hover:[stroke-dashoffset:1]"
      />
    </template>

    <!-- A globe, whose meridian flips over -->
    <template v-else-if="name === 'languages'">
      <circle cx="24" cy="24" r="19" />
      <ellipse cx="24" cy="24" rx="8" ry="19" class="icon-part motion-safe:group-hover:-scale-x-100" />
      <path d="M5.5 24h37" />
    </template>

    <!-- Three tabs in a stack; the current one moves down a place -->
    <template v-else-if="name === 'verticalTabs'">
      <rect
        x="6"
        y="6"
        width="36"
        height="9"
        rx="4.5"
        fill="currentColor"
        class="icon-part motion-safe:group-hover:translate-y-[13.5px]"
      />
      <rect
        x="6"
        y="19.5"
        width="36"
        height="9"
        rx="4.5"
        class="icon-part motion-safe:group-hover:-translate-y-[13.5px]"
      />
      <rect x="6" y="33" width="36" height="9" rx="4.5" />
    </template>

    <!-- Four Spaces; the current one moves across -->
    <template v-else-if="name === 'spaces'">
      <rect
        x="6"
        y="6"
        width="14.5"
        height="14.5"
        rx="4.5"
        fill="currentColor"
        class="icon-part motion-safe:group-hover:translate-x-[21.5px]"
      />
      <rect
        x="27.5"
        y="6"
        width="14.5"
        height="14.5"
        rx="4.5"
        class="icon-part motion-safe:group-hover:-translate-x-[21.5px]"
      />
      <rect x="6" y="27.5" width="14.5" height="14.5" rx="4.5" />
      <rect x="27.5" y="27.5" width="14.5" height="14.5" rx="4.5" />
    </template>

    <!-- A page held in a viewfinder, which comes forward -->
    <template v-else-if="name === 'peek'">
      <path
        d="M6 16v-3a7 7 0 0 1 7-7h3M32 6h3a7 7 0 0 1 7 7v3M42 32v3a7 7 0 0 1-7 7h-3M16 42h-3a7 7 0 0 1-7-7v-3"
        class="icon-part motion-safe:group-hover:scale-110"
      />
      <rect
        x="16"
        y="17"
        width="16"
        height="14"
        rx="3.5"
        fill="currentColor"
        class="icon-part motion-safe:group-hover:scale-125"
      />
    </template>

    <!-- Two pages side by side, which part -->
    <template v-else-if="name === 'splitView'">
      <rect
        x="6"
        y="7"
        width="14.5"
        height="34"
        rx="5"
        class="icon-part motion-safe:group-hover:-translate-x-[2.5px]"
      />
      <rect
        x="27.5"
        y="7"
        width="14.5"
        height="34"
        rx="5"
        fill="currentColor"
        class="icon-part motion-safe:group-hover:translate-x-[2.5px]"
      />
    </template>
  </svg>
</template>
