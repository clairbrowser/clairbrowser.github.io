<!-- The stage under the headline: Clair's window on the icon's colour field.

     The window is drawn in code (DemoWindow), with a pointer that uses it: it
     switches tabs, makes a split view, and switches Spaces. Nothing moves until
     the visitor asks: the button over the window plays the scene once, and
     when it ends the button comes back to play it again. A press anywhere on
     the window does what the button does, and pauses the scene while it plays.
     A small bar under the window shows how far the scene has come. It is
     only a picture of the time, and takes no press.

     data-nosnippet keeps the window's text, much of it a Wikipedia article, out
     of the description that a search engine shows for the home page. -->
<script setup lang="ts">
const status = ref<"waiting" | "playing" | "paused" | "ended">("waiting");

function toggle() {
  status.value = status.value === "playing" ? "paused" : "playing";
}

// The bar is drawn directly, a frame at a time, as the scene reports its time.
const bar = ref<HTMLElement>();
function showProgress(value: number) {
  if (bar.value) bar.value.style.scale = `${value} 1`;
}

const label = computed(() => {
  if (status.value === "playing") return "home.stagePause";
  return status.value === "ended" ? "home.stageReplay" : "home.stagePlay";
});
</script>

<template>
  <div
    data-nosnippet
    class="wallpaper relative w-full overflow-hidden rounded-3xl p-[4%] select-none sm:rounded-4xl sm:p-[6%] lg:rounded-5xl"
  >
    <DemoWindow
      :playing="status === 'playing'"
      :label="$t('home.stageAlt')"
      class="cursor-pointer"
      @click="toggle"
      @ended="status = 'ended'"
      @progress="showProgress"
    />

    <!-- The bar sits in the middle of the margin under the window. Its holder
         is that margin: no height of its own, and half the margin as padding
         above and below, which is a share of the stage's width as the margin
         is. -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 bottom-0 box-content h-0 py-[2%] transition-opacity duration-300 ease-out-expo sm:py-[3%]"
      :class="status === 'playing' || status === 'paused' ? '' : 'opacity-0'"
    >
      <div
        class="mx-auto h-[3px] w-14 -translate-y-1/2 overflow-hidden rounded-full bg-ground/30 sm:h-1 sm:w-24 dark:bg-ink/30"
      >
        <div ref="bar" class="h-full origin-left scale-x-0 rounded-full bg-ground dark:bg-ink" />
      </div>
    </div>

    <!-- The one control. While the scene plays it steps aside, and shows only
         to the keyboard's focus, so that it never covers what it is playing. -->
    <button
      type="button"
      :aria-label="$t(label)"
      class="group absolute inset-0 m-auto grid size-12 place-items-center rounded-2xl border-[3px] border-current sm:border-4 bg-ink/85 text-ground backdrop-blur-xl transition duration-300 ease-out-expo hover:bg-ink motion-safe:active:scale-[0.98] sm:size-16 sm:rounded-3xl lg:size-20 lg:rounded-4xl"
      :class="
        status === 'playing' &&
        'pointer-events-none scale-90 opacity-0 focus-visible:scale-100 focus-visible:opacity-100'
      "
      @click="toggle"
    >
      <UiIcon
        :name="status === 'playing' ? 'pause' : status === 'ended' ? 'replay' : 'play'"
        class="size-6 sm:size-8 lg:size-10"
      />
    </button>
  </div>
</template>
