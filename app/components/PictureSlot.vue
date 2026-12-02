<!--
  A picture area on one of the page's colour fields.

  The field holds a pane whose shape follows `kind`: a window cropped by the
  field's lower edge, a floating bar, a sheet or a card. With `src` or `video`
  the capture fills that pane. Without one the pane is empty and the slot names
  the capture it is waiting for, so nothing is drawn to stand in for a real
  screenshot of Clair.

  To fill a slot, put the file in `public/captures/` and pass its path as `src`
  (with `alt`), or as `video` (with `poster` and `alt`), where the slot is used.
-->
<script setup lang="ts">
import logoUrl from "~/assets/brand/logo.svg";

defineProps<{
  /** Which of the mark's sky colours the field takes. `clear` has no field:
      the pane sits whole on the page, for the picture that opens it. */
  tone: "sky" | "lilac" | "rose" | "sun" | "clear";
  /** What the capture will show; the label of an empty slot. */
  what: string;
  /** The shape of the thing captured. Defaults to a window. */
  kind?: "window" | "bar" | "sheet" | "card";
  /** CSS aspect-ratio of the area, such as "16 / 9". */
  ratio?: string;
  src?: string;
  video?: string;
  poster?: string;
  alt?: string;
  /** Show Clair's mark in the empty pane. For the picture that opens the page. */
  mark?: boolean;
}>();

const player = ref<HTMLVideoElement | null>(null);

// A recording plays on its own, silently, unless the visitor asked for less motion.
onMounted(() => {
  if (player.value && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    player.value.pause();
    player.value.controls = true;
  }
});
</script>

<template>
  <figure
    class="slot"
    :class="[`slot--${tone}`, `slot--${kind ?? 'window'}`]"
    :style="{ aspectRatio: ratio ?? '4 / 3' }"
  >
    <div v-if="video || src" class="slot__pane slot__pane--filled">
      <video
        v-if="video"
        ref="player"
        :src="video"
        :poster="poster"
        :aria-label="alt"
        autoplay
        muted
        loop
        playsinline
      />
      <img v-else :src="src" :alt="alt ?? ''" loading="lazy" />
    </div>
    <template v-else>
      <div class="slot__pane" aria-hidden="true">
        <img v-if="mark" class="slot__mark" :src="logoUrl" alt="" width="128" height="128" />
      </div>
      <figcaption class="slot__label">
        <span class="slot__state">{{ $t("slot.pending") }}</span>
        <span class="slot__what">{{ what }}</span>
      </figcaption>
    </template>
  </figure>
</template>

<style scoped>
.slot {
  --pane-radius: clamp(0.6rem, 0.4rem + 0.8vw, 1rem);

  position: relative;
  overflow: hidden;
  border-radius: clamp(1.25rem, 0.9rem + 1.4vw, 2rem);
  background: var(--field-sky);
  color: var(--on-field);
}

.slot--lilac {
  background: var(--field-lilac);
}

.slot--rose {
  background: var(--field-rose);
}

.slot--sun {
  background: var(--field-sun);
}

/* No field: the page's own sky is behind the pane, which is shown whole. */
.slot--clear {
  --pane-radius: clamp(0.9rem, 0.6rem + 1vw, 1.5rem);

  overflow: visible;
  border-radius: 0;
  background: none;
}

.slot--clear .slot__pane {
  inset: 0;
  border-bottom: 1px solid var(--pane-line);
  border-radius: var(--pane-radius);
}

.slot--clear .slot__label {
  inset-inline: 0;
  padding-inline: clamp(1.1rem, 3%, 2.25rem);
  padding-bottom: clamp(1rem, 3%, 2rem);
}

/* A window: it runs off the field's lower edge. */
.slot__pane {
  position: absolute;
  inset: 11% 9% -1px 9%;
  overflow: hidden;
  border: 1px solid var(--pane-line);
  border-bottom: 0;
  border-radius: var(--pane-radius) var(--pane-radius) 0 0;
  background: var(--pane);
}

/* The other shapes float whole on the field, above the label. */
.slot--bar .slot__pane,
.slot--sheet .slot__pane,
.slot--card .slot__pane {
  bottom: auto;
  border-bottom: 1px solid var(--pane-line);
  border-radius: var(--pane-radius);
}

.slot--bar .slot__pane {
  inset-block-start: 24%;
  inset-inline: 12%;
  aspect-ratio: 5 / 2;
}

.slot--sheet .slot__pane {
  inset-block-start: 13%;
  inset-inline: 23%;
  aspect-ratio: 4 / 3;
}

.slot--card .slot__pane {
  inset-block-start: 8%;
  inset-inline: 19%;
  aspect-ratio: 5 / 7;
}

.slot__pane--filled {
  border: 0;
  background: none;
  box-shadow: var(--shadow);
}

/* A bar, sheet or card capture keeps its own proportions: it is shown whole,
   centred on the field, however it was cropped when it was taken. */
.slot--bar .slot__pane--filled,
.slot--sheet .slot__pane--filled,
.slot--card .slot__pane--filled {
  inset: 9% 10%;
  display: grid;
  place-items: center;
  aspect-ratio: auto;
  overflow: visible;
  border: 0;
  border-radius: 0;
  box-shadow: none;
}

.slot__pane--filled img,
.slot__pane--filled video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top left;
}

.slot--bar .slot__pane--filled > *,
.slot--sheet .slot__pane--filled > *,
.slot--card .slot__pane--filled > * {
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: var(--pane-radius);
  box-shadow: var(--shadow);
}

.slot__mark {
  position: absolute;
  inset: 0 0 22% 0;
  margin: auto;
  width: clamp(3.5rem, 11%, 8rem);
  height: auto;
}

.slot__label {
  position: absolute;
  inset: auto 9% 0 9%;
  display: grid;
  gap: 0.2rem;
  padding: 0 clamp(0.9rem, 2.2%, 1.5rem) clamp(0.9rem, 5%, 1.5rem);
}

.slot--bar .slot__label,
.slot--sheet .slot__label,
.slot--card .slot__label {
  padding-inline: 0;
}

.slot__state {
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1.4;
}

.slot__what {
  font-family: var(--serif);
  font-size: clamp(1.0625rem, 0.95rem + 0.5vw, 1.3125rem);
  font-weight: 400;
  line-height: 1.25;
  text-wrap: balance;
}
</style>
