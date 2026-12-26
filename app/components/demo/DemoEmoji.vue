<!-- A Space's icon in the window on the stage, centred on a point. macOS and
     WebKit draw a small emoji larger than its font size and Chromium doesn't,
     so no one font size matches Clair in every browser. They agree on a large
     one, so it is drawn large and scaled down.

     `size` is the em the emoji is scaled to: its ink is about 0.94 of it. -->
<script setup lang="ts">
const { size } = defineProps<{ emoji: string; size: number }>();

const drawn = 64;
</script>

<template>
  <span class="relative block size-0">
    <span
      class="absolute top-0 left-0 leading-none whitespace-nowrap"
      :style="{ fontSize: `${drawn}px`, transform: `translate(-50%, -50%) scale(${size / drawn})` }"
      >{{ emoji }}</span
    >
  </span>
</template>
