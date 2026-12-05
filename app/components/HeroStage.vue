<!-- The stage under the headline: Clair's window on the icon's colour field.

     The window shows a real screenshot of Clair when one exists. Save a capture
     of the window alone (no desktop, no shadow), at about 2880 × 1800, as
     app/assets/screenshots/window.png (or .jpg, .webp or .avif) and it replaces
     the empty pane on the next build. Until then the pane holds only the icon:
     the site never shows a drawn imitation of Clair's interface. -->
<script setup lang="ts">
const captures = import.meta.glob<string>("~/assets/screenshots/window.{png,jpg,webp,avif}", {
  eager: true,
  import: "default",
  query: "?url",
});
const screenshot = Object.values(captures)[0];
</script>

<template>
  <div
    class="wallpaper relative aspect-5/3 w-full overflow-hidden rounded-4xl select-none sm:aspect-2/1 sm:rounded-5xl"
  >
    <div
      class="absolute top-[11%] left-[8%] w-[84%] overflow-hidden rounded-lg shadow-[0_2rem_4rem_-1rem_rgb(38_10_58/0.55)] sm:rounded-2xl"
    >
      <img v-if="screenshot" :src="screenshot" :alt="$t('home.stageAlt')" class="block w-full" />

      <div
        v-else
        aria-hidden="true"
        class="flex aspect-16/10 items-center justify-center bg-ground/75 backdrop-blur-2xl"
      >
        <img src="/images/logo-large.svg" alt="" width="128" height="128" class="w-[13%]" />
      </div>
    </div>
  </div>
</template>
