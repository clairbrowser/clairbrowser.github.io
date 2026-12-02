<!--
  The floating bar at the top: the mark, a link to each section and the download.
  A marker slides behind the link of the section the visitor is reading.
-->
<script setup lang="ts">
import logoUrl from "~/assets/brand/logo.svg";

const props = defineProps<{
  /** The ids of the page's sections, in order. Each has a `nav.<id>` string. */
  sections: string[];
}>();

const active = ref(props.sections[0]);
const list = ref<HTMLElement | null>(null);
const marker = ref({ left: 0, width: 0, ready: false });

function placeMarker() {
  const link = list.value?.querySelector<HTMLElement>(`[data-section="${active.value}"]`);
  if (!link || !list.value) return;
  marker.value = { left: link.offsetLeft, width: link.offsetWidth, ready: true };

  // On a narrow screen the links scroll sideways; keep the current one in view.
  const overflow = list.value.scrollWidth - list.value.clientWidth;
  if (overflow > 0) {
    const centred = link.offsetLeft - (list.value.clientWidth - link.offsetWidth) / 2;
    // The stylesheet's reduced-motion rule doesn't reach a scroll asked for here.
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.value.scrollTo({
      left: Math.max(0, Math.min(overflow, centred)),
      behavior: calm ? "instant" : "smooth",
    });
  }
}

// The current section is the last one whose top has passed a line just above
// the middle of the screen. Reading it from the layout, and not from crossings,
// keeps it right after a jump, a reload part-way down, or the end of the page.
function findActive() {
  const line = window.innerHeight * 0.4;
  let current = props.sections[0];
  for (const id of props.sections) {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= line) current = id;
  }
  active.value = current;
}

let frame = 0;
function onScroll() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    findActive();
  });
}

function onResize() {
  findActive();
  placeMarker();
}

onMounted(() => {
  findActive();
  placeMarker();
  document.fonts?.ready.then(placeMarker);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
});

onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onResize);
});

watch(active, () => nextTick(placeMarker));
</script>

<template>
  <header class="bar">
    <a class="bar__home" :href="`#${sections[0]}`" :aria-label="$t('nav.home')">
      <img :src="logoUrl" alt="" width="28" height="28" />
    </a>

    <nav :aria-label="$t('nav.label')">
      <ul ref="list" class="bar__list">
        <li
          class="bar__marker"
          :class="{ 'bar__marker--ready': marker.ready }"
          :style="{ width: `${marker.width}px`, transform: `translateX(${marker.left}px)` }"
          aria-hidden="true"
        />
        <li v-for="id in sections" :key="id">
          <a
            class="bar__link"
            :class="{ 'bar__link--current': id === active }"
            :href="`#${id}`"
            :data-section="id"
            :aria-current="id === active ? 'location' : undefined"
          >
            {{ $t(`nav.${id}`) }}
          </a>
        </li>
      </ul>
    </nav>

    <a class="bar__download" :href="release.downloadUrl">{{ $t("nav.download") }}</a>
  </header>
</template>

<style scoped>
.bar {
  position: fixed;
  z-index: 10;
  top: 0.875rem;
  left: 50%;
  translate: -50% 0;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  max-width: calc(100% - 1.5rem);
  padding: 0.375rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--bar);
  backdrop-filter: blur(18px) saturate(1.5);
  box-shadow: var(--shadow);
}

.bar__home {
  flex: none;
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
}

nav {
  min-width: 0;
}

.bar__list {
  position: relative;
  display: flex;
  overflow-x: auto;
  scrollbar-width: none;
  border-radius: 999px;
}

.bar__list::-webkit-scrollbar {
  display: none;
}

.bar__marker {
  position: absolute;
  inset-block: 0;
  left: 0;
  border-radius: 999px;
  background: var(--marker);
  opacity: 0;
}

.bar__marker--ready {
  opacity: 1;
  transition:
    transform 0.5s var(--ease),
    width 0.5s var(--ease);
}

.bar__link {
  position: relative;
  display: block;
  padding: 0.5rem 0.95rem;
  border-radius: 999px;
  color: var(--ink-soft);
  font-size: 0.9375rem;
  font-weight: 500;
  line-height: 1.5rem;
  white-space: nowrap;
  text-decoration: none;
  transition: color 0.25s var(--ease);
}

.bar__link:hover,
.bar__link--current {
  color: var(--on-marker);
}

.bar__download {
  flex: none;
  margin-left: 0.25rem;
  padding: 0.5rem 1.1rem;
  border-radius: 999px;
  background: var(--action);
  color: var(--on-action);
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.5rem;
  text-decoration: none;
  transition: background-color 0.2s var(--ease);
}

.bar__download:hover {
  background: var(--action-hover);
}

@media (max-width: 47.5rem) {
  .bar {
    top: 0.5rem;
    width: calc(100% - 1rem);
    max-width: none;
  }

  nav {
    flex: 1;
  }

  /* Fade the links out where they scroll under the ends of the bar. */
  .bar__list {
    mask-image: linear-gradient(90deg, transparent, #000 1rem, #000 calc(100% - 1rem), transparent);
  }

  .bar__link {
    padding-inline: 0.8rem;
  }
}
</style>
