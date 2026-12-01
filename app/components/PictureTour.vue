<!--
  A run of features shown one picture at a time. On a wide screen the picture
  stays in place beside the text and changes as the visitor scrolls down past
  each item, so two pictures never sit side by side and nothing scrolls
  sideways. On a narrow screen every item carries its own picture above it.
-->
<script setup lang="ts">
type Item = {
  id: string;
  tone: "sky" | "lilac" | "rose" | "peach" | "sun" | "dusk";
  kind?: "window" | "bar" | "sheet" | "card";
  /** What the item's capture will show. */
  what: string;
  title: string;
  body: string;
};

const props = defineProps<{
  items: Item[];
  /** Which side the picture stays on. Defaults to the right. */
  side?: "left" | "right";
  /** The heading level of each item's title. Defaults to h3. */
  heading?: "h3" | "h4";
}>();

const current = ref(0);
const steps = ref<HTMLElement[]>([]);

// The current item is the one whose text is nearest the middle of the screen.
function findCurrent() {
  const middle = window.innerHeight / 2;
  let nearest = 0;
  let distance = Infinity;
  steps.value.forEach((step, index) => {
    const box = step.getBoundingClientRect();
    const away = Math.abs((box.top + box.bottom) / 2 - middle);
    if (away < distance) {
      distance = away;
      nearest = index;
    }
  });
  current.value = nearest;
}

let frame = 0;
function onScroll() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    findCurrent();
  });
}

onMounted(() => {
  findCurrent();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
});

onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
});
</script>

<template>
  <div class="tour" :class="`tour--${props.side ?? 'right'}`">
    <ol class="tour__steps">
      <li
        v-for="(item, index) in items"
        :key="item.id"
        :ref="
          (el) => {
            if (el) steps[index] = el as HTMLElement;
          }
        "
        class="tour__step"
        :class="{ 'tour__step--current': index === current }"
      >
        <PictureSlot class="tour__inline" :tone="item.tone" :kind="item.kind" ratio="4 / 3" :what="item.what" />
        <component :is="heading ?? 'h3'" class="tour__title">{{ item.title }}</component>
        <p class="tour__body">{{ item.body }}</p>
      </li>
    </ol>

    <div class="tour__column">
      <div class="tour__stage">
        <PictureSlot
          v-for="(item, index) in items"
          :key="item.id"
          class="tour__picture"
          :class="{ 'tour__picture--current': index === current }"
          :tone="item.tone"
          :kind="item.kind"
          ratio="4 / 3"
          :what="item.what"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.tour {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 0 clamp(1.5rem, 0.5rem + 4vw, 5rem);
}

.tour--left {
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
}

.tour--left .tour__steps {
  order: 2;
}

.tour__step {
  display: grid;
  align-content: center;
  gap: 1rem;
  min-height: 64svh;
}

.tour__title {
  color: var(--ink-soft);
  font-family: var(--serif);
  font-size: clamp(2rem, 1.5rem + 2vw, 3rem);
  font-weight: 300;
  line-height: 1.08;
  letter-spacing: -0.02em;
  text-wrap: balance;
  transition: color 0.5s var(--ease);
}

.tour__step--current .tour__title {
  color: var(--ink);
}

.tour__body {
  max-width: 26em;
  color: var(--ink-soft);
  font-size: clamp(1.0625rem, 1rem + 0.35vw, 1.25rem);
  line-height: 1.55;
}

.tour__inline {
  display: none;
}

/* The column measures itself so the picture can hold the middle of the screen:
   the stage is three quarters as tall as the column is wide. */
.tour__column {
  container-type: inline-size;
}

.tour__stage {
  position: sticky;
  top: max(5.5rem, calc(50svh - 37.5cqw));
  height: 75cqw;
}

.tour__picture {
  position: absolute;
  inset: 0;
  opacity: 0;
  visibility: hidden;
  transform: translateY(1.5rem) scale(0.985);
  transition:
    opacity 0.6s var(--ease),
    transform 0.9s var(--ease),
    visibility 0s 0.6s;
}

.tour__picture--current {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition:
    opacity 0.6s var(--ease),
    transform 0.9s var(--ease);
}

@media (max-width: 53.75rem) {
  .tour,
  .tour--left {
    grid-template-columns: minmax(0, 1fr);
  }

  .tour__column {
    display: none;
  }

  .tour__steps {
    display: grid;
    gap: clamp(3rem, 2rem + 5vw, 4.5rem);
  }

  .tour__step {
    min-height: 0;
    gap: 0.75rem;
  }

  .tour__inline {
    display: block;
    margin-bottom: 1rem;
  }

  .tour__title {
    color: var(--ink);
    font-size: clamp(1.75rem, 1.4rem + 1.6vw, 2.25rem);
  }
}
</style>
