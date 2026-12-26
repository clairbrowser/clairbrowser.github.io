<!-- Clair's window, drawn in code on the home page's stage, with a pointer
     that uses it: it switches tabs, drags a tab onto the page to split it,
     switches Spaces, and separates the split, which leaves the window as it
     started. The scene plays once, when the stage asks for it, and then says
     that it has ended.

     The window is drawn as Clair draws it with the toolbar hidden, so the
     browser controls and the URL field are in the sidebar. Its measurements
     and fills are Clair's own (Metrics.swift, Fills.swift, and WindowLayout.swift
     in the clair repository), and its colours are the app's and macOS's, not
     the site's palette. It follows the page's light or dark appearance.

     Every size inside is in px, in Clair's points: the window is laid out at
     one size per breakpoint (--w by --h, with a --side wide sidebar) and then
     scaled as a whole to the width it is given. It is a picture, hidden from
     assistive technology beneath one label. Nothing inside it takes the
     visitor's pointer; a press anywhere on it reaches the stage, which pauses
     or plays the scene. -->
<script setup lang="ts">
import apnews from "~/assets/images/demo/apnews.png";
import calendar from "~/assets/images/demo/calendar.png";
import github from "~/assets/images/demo/github.png";
import githubDark from "~/assets/images/demo/github-dark.png";
import gmail from "~/assets/images/demo/gmail.png";
import slack from "~/assets/images/demo/slack.png";
import wikipedia from "~/assets/images/demo/wikipedia.png";
import youtubeMusic from "~/assets/images/demo/youtube-music.png";
import type { DemoPoint } from "~/composables/useDemoPlayer";

const props = defineProps<{ playing: boolean; label: string }>();
const emit = defineEmits<{ ended: []; progress: [value: number] }>();

type TabId = "cat" | "rabbit" | "cabbit" | "clair" | "faqs";
type Row = { kind: "tab"; id: TabId } | { kind: "split"; ids: [TabId, TabId] };

const { t } = useI18n();

const state = reactive({
  space: "home" as "home" | "work",
  tab: "cat" as "cat" | "rabbit",
  split: false,
  // What the pointer is over, as the key of a data-demo attribute
  hover: undefined as string | undefined,
  inSidebar: false,
  pressed: false,
  // The dragged tab: how far into its row it was taken hold of, and the half
  // of the page under it
  drag: undefined as { grip: number; zone: "none" | "left" | "right" } | undefined,
  // For a moment after a drop, while the split's panes arrive
  landing: false,
  menu: undefined as DemoPoint | undefined,
  // A chosen menu item blinks once before its menu closes, as on a Mac.
  blink: false,
});

const tabs = computed<Record<TabId, { title: string; host: string; icon: string }>>(() => ({
  cat: { title: "Cat - Wikipedia", host: "en.wikipedia.org", icon: wikipedia },
  rabbit: { title: "Rabbit - Wikipedia", host: "en.wikipedia.org", icon: wikipedia },
  cabbit: { title: "Cabbit - Wikipedia", host: "en.wikipedia.org", icon: wikipedia },
  clair: { title: t("site.title"), host: "clairbrowser.com", icon: "/favicon.png" },
  // The FAQs page's own title, as app/pages/faqs.vue sets it
  faqs: { title: `${t("site.title")} · ${t("faqs.title")}`, host: "clairbrowser.com", icon: "/favicon.png" },
}));

interface Favorite {
  icon: string;
  // The site's own favicon for a dark appearance, if it has one
  dark?: string;
}
// A split is one row in the sidebar, in the place of the tab it was made on.
interface Space {
  id: "home" | "work";
  icon: string;
  name: string;
  favorites: Favorite[];
  rows: Row[];
  selected: string;
}
const spaces = computed<Space[]>(() => [
  {
    id: "home",
    icon: "🏠",
    name: t("home.demo.home"),
    favorites: [{ icon: apnews }, { icon: github, dark: githubDark }, { icon: youtubeMusic }],
    rows: state.split
      ? [
          { kind: "split", ids: ["cat", "rabbit"] },
          { kind: "tab", id: "cabbit" },
        ]
      : [
          { kind: "tab", id: "cat" },
          { kind: "tab", id: "rabbit" },
          { kind: "tab", id: "cabbit" },
        ],
    selected: state.split ? "split" : state.tab,
  },
  {
    id: "work",
    icon: "💼",
    name: t("home.demo.work"),
    favorites: [{ icon: gmail }, { icon: calendar }, { icon: slack }],
    rows: [
      { kind: "tab", id: "clair" },
      { kind: "tab", id: "faqs" },
    ],
    selected: "clair",
  },
]);

// The pages the window shows: two while the Home Space shows its split.
const panes = computed<TabId[]>(() => {
  if (state.space === "work") return ["clair"];
  return state.split ? ["cat", "rabbit"] : [state.tab];
});
const isSplit = computed(() => panes.value.length === 2);
const favorites = computed(() => spaces.value.find((space) => space.id === state.space)!.favorites);
// The URL field shows the focused pane's address; the scene's split keeps its
// leading pane focused.
const host = computed(() => tabs.value[panes.value[0]!].host);

// While a tab is dragged over one half of the page, the page moves to the
// other half and the half under the pointer becomes the drop zone.
const half = "calc(50% - 5px)";
const across = "calc(50% + 5px)";
const leading = computed(() => {
  if (state.drag?.zone === "left") return { left: across, width: half };
  if (state.drag?.zone === "right" || isSplit.value) return { left: "0px", width: half };
  return { left: "0px", width: "100%" };
});
const dropZone = computed(() => {
  const zone = state.drag?.zone;
  if (zone === "left") return { left: "0px", width: half };
  if (zone === "right") return { left: across, width: half };
  return undefined;
});
// The drop zone keeps its place while it fades out.
const dropZonePlace = ref<{ left: string; width: string }>();
watch(dropZone, (zone) => {
  if (zone) dropZonePlace.value = zone;
});

const menuItems = computed(() => [
  { key: "moveLeft", label: t("home.demo.moveLeft"), disabled: true },
  { key: "moveRight", label: t("home.demo.moveRight") },
  { key: "rule" },
  { key: "separate", label: t("home.demo.separate") },
  { key: "closeTab", label: t("home.demo.closeTab") },
]);

const frame = ref<HTMLElement>();
const root = ref<HTMLElement>();
const sidebar = ref<HTMLElement>();
const area = ref<HTMLElement>();
const pointer = ref<HTMLElement>();
const ghost = ref<HTMLElement>();

// The window is scaled, so what the browser measures is turned back into the
// window's own points.
interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}
function origin() {
  const box = root.value!.getBoundingClientRect();
  return { left: box.left, top: box.top, scale: box.width / root.value!.offsetWidth || 1 };
}
function boxOf(element: Element, from = origin()): Box {
  const box = element.getBoundingClientRect();
  return {
    left: (box.left - from.left) / from.scale,
    top: (box.top - from.top) / from.scale,
    width: box.width / from.scale,
    height: box.height / from.scale,
  };
}
// A point inside the element with this key, as fractions of its size.
function spot(key: string, x = 0.5, y = 0.5): DemoPoint {
  const box = boxOf(root.value!.querySelector(`[data-demo="${key}"]`)!);
  return { x: box.left + box.width * x, y: box.top + box.height * y };
}
// Where the pointer rests before and after the scene: over the page.
function restingPoint(): DemoPoint {
  return { x: root.value!.offsetWidth * 0.63, y: root.value!.offsetHeight * 0.8 };
}

// Works out what the pointer is over, so rows and buttons can answer it as
// they do in Clair. The smallest thing under the pointer wins.
function sense(point: DemoPoint) {
  const from = origin();
  let hover: string | undefined;
  let smallest = Infinity;
  for (const element of root.value!.querySelectorAll<HTMLElement>("[data-demo]")) {
    const box = boxOf(element, from);
    const inside =
      point.x >= box.left && point.x <= box.left + box.width && point.y >= box.top && point.y <= box.top + box.height;
    if (inside && box.width * box.height < smallest) {
      smallest = box.width * box.height;
      hover = element.dataset.demo;
    }
  }
  state.hover = state.drag ? undefined : hover;
  state.inSidebar = point.x < sidebar.value!.offsetWidth;
  if (state.drag) {
    const page = boxOf(area.value!, from);
    if (point.x < page.left) state.drag.zone = "none";
    else state.drag.zone = point.x < page.left + page.width / 2 ? "left" : "right";
  }
}

// The pointer and the dragged tab's image are moved here, a frame at a time,
// and never by the template, which would put them back when it next renders.
function place(point: DemoPoint) {
  const translate = `${point.x}px ${point.y}px`;
  pointer.value!.style.translate = translate;
  if (ghost.value) ghost.value.style.translate = translate;
}

// The scene's length: its sleeps, and DEMO_MOVE for each of its eight moves.
// It is what the stage's progress bar is measured against.
const sceneLength = 11665 + 8 * DEMO_MOVE;

const player = useDemoPlayer(
  { x: 0, y: 0 },
  (point) => {
    place(point);
    sense(point);
  },
  (time) => emit("progress", Math.min(time / sceneLength, 1)),
);

async function settle() {
  await nextTick();
  sense(player.point);
}

async function click(action: () => void) {
  await player.sleep(110);
  state.pressed = true;
  await player.sleep(110);
  action();
  state.pressed = false;
  await settle();
}

// One run of the scene, from the window at rest back to the window at rest.
async function scene() {
  player.rewind();
  await player.sleep(350);

  // Switch tabs.
  await player.move(spot("tab:rabbit", 0.45));
  await click(() => {
    state.tab = "rabbit";
  });
  await player.sleep(1500);

  // Drag the first tab onto the page's leading half: a split view, with the
  // dropped tab leading and focused.
  await player.move(spot("tab:cat", 0.4));
  await player.sleep(200);
  state.pressed = true;
  await player.sleep(170);
  const row = boxOf(root.value!.querySelector('[data-demo="tab:cat"]')!);
  state.drag = { grip: player.point.x - row.left, zone: "none" };
  await nextTick();
  place(player.point);
  const page = boxOf(area.value!);
  await player.move({ x: page.left + page.width * 0.27, y: page.top + page.height * 0.44 }, 1050);
  await player.sleep(560);
  state.pressed = false;
  state.drag = undefined;
  state.split = true;
  state.landing = true;
  await settle();
  await player.sleep(300);
  state.landing = false;
  await player.sleep(2000);

  // Switch to the other Space, which has its own tabs, and back.
  await player.move(spot("space:work"));
  await click(() => {
    state.space = "work";
  });
  await player.sleep(2400);
  await player.move(spot("space:home"));
  await click(() => {
    state.space = "home";
  });
  await player.sleep(1400);

  // Separate the split from its pane's menu: both tabs are rows again, and
  // the focused pane's page shows alone, which is where the scene started.
  await player.move(spot("split-button"));
  await click(() => {
    const button = boxOf(root.value!.querySelector('[data-demo="split-button"]')!);
    state.menu = { x: button.left - 4, y: button.top + button.height + 7 };
  });
  await player.sleep(260);
  await player.move(spot("menu:separate", 0.32));
  await player.sleep(260);
  state.pressed = true;
  await player.sleep(90);
  state.pressed = false;
  state.blink = true;
  await player.sleep(75);
  state.blink = false;
  await player.sleep(110);
  state.menu = undefined;
  await player.sleep(160);
  state.split = false;
  state.tab = "cat";
  await settle();
  await player.sleep(600);
  await player.move(restingPoint());
  await player.sleep(350);
}

// The scene runs once each time it is asked for, and only while it is on
// screen and in a visible tab. When it ends it says so, and waits to be asked
// again.
let running = false;
let onScreen = false;
let watcher: IntersectionObserver | undefined;

// Whatever in the window is part way through a transition or an animation
// stops and starts with the pointer, where it is, so a pause holds the whole
// picture still.
function holdMotion(held: boolean) {
  for (const animation of root.value?.getAnimations({ subtree: true }) ?? []) {
    if (held) animation.pause();
    else if (animation.playState === "paused") animation.play();
  }
}

function sync() {
  if (props.playing && onScreen && !document.hidden) {
    if (!running) {
      running = true;
      void scene().then(() => {
        running = false;
        player.pause();
        emit("ended");
      });
    }
    holdMotion(false);
    player.play();
  } else {
    player.pause();
    holdMotion(true);
  }
}

watch(() => props.playing, sync);

// The window's scale is the frame's width over the window's own. The
// stylesheet works it out by itself where the browser can divide one length
// by another; this sets it everywhere else, and keeps it as the frame resizes.
let sizes: ResizeObserver | undefined;
function fit() {
  if (frame.value && root.value) root.value.style.scale = String(frame.value.clientWidth / root.value.offsetWidth);
}

onMounted(() => {
  fit();
  sizes = new ResizeObserver(fit);
  sizes.observe(frame.value!);
  sizes.observe(root.value!);
  // The other article's photographs are decoded before the pointer first
  // switches to it, so the page arrives whole.
  for (const article of Object.values(demoArticles)) {
    for (const photo of article.photos) {
      const image = new Image();
      image.src = photo.src;
      image.decode().catch(() => {});
    }
  }
  Object.assign(player.point, restingPoint());
  watcher = new IntersectionObserver(
    ([entry]) => {
      // The threshold says when to look; the ratio says how much shows.
      onScreen = (entry?.intersectionRatio ?? 0) >= 0.35;
      sync();
    },
    { threshold: 0.35 },
  );
  watcher.observe(frame.value!);
  document.addEventListener("visibilitychange", sync);
});

onBeforeUnmount(() => {
  watcher?.disconnect();
  sizes?.disconnect();
  document.removeEventListener("visibilitychange", sync);
  player.stop();
});

// Clair's fills (Fills.swift), in Light and Dark Mode.
const text = "text-black/85 dark:text-white/85";
const dim = "text-black/50 dark:text-white/55";
const hoverFill = "bg-black/6 dark:bg-white/9";
const activeFill = "bg-white/90 shadow-[0_1px_2px_rgb(0_0_0/0.12)] dark:bg-white/24";
const button = "grid size-[32px] place-items-center rounded-[6px] transition-colors duration-150";
const toolButton = "grid h-[24px] w-[32px] shrink-0 place-items-center rounded-[6px] transition-colors duration-150";
</script>

<template>
  <div
    ref="frame"
    role="img"
    :aria-label="label"
    class="relative aspect-[620/470] [--h:470] [--side:218] [--w:620] sm:aspect-[760/540] sm:[--h:540] sm:[--side:228] sm:[--w:760] md:aspect-[860/580] md:[--h:580] md:[--w:860] lg:aspect-[1000/620] lg:[--h:620] lg:[--w:1000]"
  >
    <!-- The container the window measures itself against is a child of the
         frame, and not the frame: Safari 18 gives a container that also has an
         aspect ratio no height. -->
    <div class="@container absolute inset-0">
      <div
        ref="root"
        aria-hidden="true"
        class="pointer-events-none absolute top-0 left-0 h-[calc(var(--h)*1px)] w-[calc(var(--w)*1px)] origin-top-left motion-reduce:**:transition-none! [scale:tan(atan2(100cqw,calc(var(--w)*1px)))] overflow-hidden rounded-[16px] bg-[#f1f1f1]/85 font-normal shadow-[0_32px_64px_-16px_rgb(38_10_58/0.55)] backdrop-blur-[40px] backdrop-saturate-150 dark:bg-[#0d0e13]"
        :class="text"
      >
        <!-- The sidebar -->
        <div ref="sidebar" class="absolute inset-y-0 left-0 w-[calc(var(--side)*1px)]">
          <div class="absolute top-[17px] left-[16px] flex gap-[8px]">
            <span class="size-[14px] rounded-full bg-[#ff5f57] inset-ring-[0.5px] inset-ring-black/15" />
            <span class="size-[14px] rounded-full bg-[#febc2e] inset-ring-[0.5px] inset-ring-black/15" />
            <span class="size-[14px] rounded-full bg-[#28c840] inset-ring-[0.5px] inset-ring-black/15" />
          </div>
          <div class="absolute top-[8px] left-[81px]" :class="[button, dim]">
            <DemoGlyph name="sidebar" class="size-[17px]" />
          </div>
          <!-- Back, forward, and reload leave the sidebar while a split shows:
             each pane's header has its own. -->
          <div
            class="absolute top-[8px] right-[6px] flex gap-[2px] transition-opacity duration-150"
            :class="[dim, isSplit && 'opacity-0']"
          >
            <div class="opacity-45" :class="button"><DemoGlyph name="back" class="size-[16px]" /></div>
            <div class="opacity-45" :class="button"><DemoGlyph name="forward" class="size-[16px]" /></div>
            <div :class="button"><DemoGlyph name="reload" class="size-[16px]" /></div>
          </div>

          <!-- The URL field. Its buttons show while the pointer is over the sidebar. -->
          <div
            data-demo="url"
            class="absolute top-[46px] right-[8px] left-[8px] flex h-[36px] items-center rounded-[10px] pr-[5px] pl-[12px] text-[13px] transition-colors duration-150"
            :class="state.hover === 'url' ? 'bg-black/9 dark:bg-white/20' : 'bg-black/[0.045] dark:bg-white/15'"
          >
            <span class="min-w-0 flex-1 truncate">{{ host }}</span>
            <span class="flex transition-opacity duration-150" :class="[dim, state.inSidebar ? '' : 'opacity-0']">
              <span class="grid size-[28px] place-items-center"><DemoGlyph name="link" class="size-[14px]" /></span>
              <span class="grid size-[28px] place-items-center"><DemoGlyph name="controls" class="size-[17px]" /></span>
            </span>
          </div>

          <!-- The Space's favorites: they stay in place while the tabs slide, and
             change with the Space. -->
          <div class="absolute top-[82px] right-0 left-0 flex gap-[8px] p-[8px]">
            <div
              v-for="favorite in favorites"
              :key="favorite.icon"
              class="grid h-[47px] flex-1 place-items-center rounded-[10px] bg-black/7 dark:bg-white/8"
            >
              <picture>
                <source v-if="favorite.dark" :srcset="favorite.dark" media="(prefers-color-scheme: dark)" />
                <img :src="favorite.icon" alt="" class="size-[16px] rounded-[3px]" />
              </picture>
            </div>
          </div>

          <!-- The Spaces, side by side: switching slides from one to the other. -->
          <div class="absolute top-[145px] right-0 bottom-[50px] left-0 overflow-hidden">
            <div
              class="flex h-full w-[200%] transition-transform duration-350 ease-out-expo"
              :class="state.space === 'work' && '-translate-x-1/2'"
            >
              <div v-for="space in spaces" :key="space.id" class="w-1/2 pt-[2.5px]">
                <div class="mb-[4.5px] flex h-[32px] items-center pl-[16px] text-[13px] font-semibold" :class="dim">
                  <!-- 14 pt in Clair, which macOS draws 16.5 pt across -->
                  <span class="grid h-[26px] w-[20px] shrink-0 place-items-center text-black dark:text-white">
                    <DemoEmoji :emoji="space.icon" :size="17.5" />
                  </span>
                  <span class="ml-[8px] truncate">{{ space.name }}</span>
                </div>

                <div class="relative flex h-[17px] items-start gap-[7px] px-[10px]">
                  <span class="mt-[7.5px] h-px flex-1 bg-black/19 dark:bg-white/19" />
                  <span
                    class="flex items-center gap-[2px] pt-px text-[11px] font-medium transition-opacity duration-150"
                    :class="[dim, state.inSidebar ? '' : 'hidden']"
                  >
                    <DemoGlyph name="down" class="size-[10px]" stroke-width="3" />
                    {{ $t("home.demo.clear") }}
                  </span>
                </div>

                <div class="h-[41px] px-[8px] pt-[2px]">
                  <div
                    :data-demo="space.id === state.space ? 'new-tab' : undefined"
                    class="flex h-[36px] items-center rounded-[10px] pl-[9px] text-[14px] transition-colors duration-100"
                    :class="[dim, space.id === state.space && state.hover === 'new-tab' && hoverFill]"
                  >
                    <span class="grid size-[18px] place-items-center"
                      ><DemoGlyph name="plus" class="size-[16px]"
                    /></span>
                    <span class="ml-[8px] truncate">{{ $t("home.demo.newTab") }}</span>
                  </div>
                </div>

                <div
                  v-for="row in space.rows"
                  :key="row.kind === 'tab' ? row.id : 'split'"
                  class="h-[41px] px-[8px] pt-[2px]"
                >
                  <!-- A tab's row -->
                  <div
                    v-if="row.kind === 'tab'"
                    :data-demo="space.id === state.space ? `tab:${row.id}` : undefined"
                    class="flex h-[36px] items-center rounded-[10px] pr-[5px] pl-[9px] text-[14px] transition-[background-color,opacity] duration-100"
                    :class="[
                      space.selected === row.id
                        ? activeFill
                        : space.id === state.space && state.hover === `tab:${row.id}` && hoverFill,
                      state.drag && row.id === 'cat' && 'opacity-40',
                    ]"
                  >
                    <span class="grid size-[18px] shrink-0 place-items-center">
                      <img :src="tabs[row.id].icon" alt="" class="size-[16px] rounded-[3px]" />
                    </span>
                    <span class="ml-[8px] min-w-0 flex-1 truncate">{{ tabs[row.id].title }}</span>
                    <span
                      class="grid size-[26px] shrink-0 place-items-center"
                      :class="[dim, space.id === state.space && state.hover === `tab:${row.id}` ? '' : 'hidden']"
                    >
                      <DemoGlyph name="close" class="size-[13px]" stroke-width="2.75" />
                    </span>
                  </div>

                  <!-- A split's row: one chip for each of its pages -->
                  <div
                    v-else
                    class="flex h-[36px] items-center gap-[3px] rounded-[10px] p-[4px] text-[14px]"
                    :class="activeFill"
                  >
                    <div
                      v-for="id in row.ids"
                      :key="id"
                      class="flex h-[28px] min-w-0 flex-1 items-center rounded-[7px] bg-black/6 px-[6px] dark:bg-white/10"
                    >
                      <img :src="tabs[id].icon" alt="" class="size-[16px] shrink-0 rounded-[3px]" />
                      <span class="ml-[6px] truncate">{{ tabs[id].title }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- The footer: downloads, the Space switcher, and the New button -->
          <div class="absolute right-0 bottom-0 left-0 flex h-[50px] items-start justify-between px-[8px] pt-[9px]">
            <div :class="[button, dim]"><DemoGlyph name="downloads" class="size-[19px]" /></div>
            <!-- 12.5 pt icons in Clair, which macOS draws 15 pt across -->
            <div class="flex">
              <div
                v-for="space in spaces"
                :key="space.id"
                :data-demo="`space:${space.id}`"
                class="grid h-[32px] w-[34px] place-items-center rounded-[6px] text-black transition-[background-color,opacity,filter] duration-150 dark:text-white"
                :class="[
                  state.hover === `space:${space.id}` && hoverFill,
                  space.id === state.space ? '' : 'opacity-45 saturate-[0.2]',
                ]"
              >
                <DemoEmoji :emoji="space.icon" :size="15.6" />
              </div>
            </div>
            <div :class="[button, dim]"><DemoGlyph name="plus" class="size-[19px]" /></div>
          </div>
        </div>

        <!-- The page: one card, or a split's two -->
        <div ref="area" class="absolute top-[10px] right-[10px] bottom-[10px] left-[calc(var(--side)*1px)]">
          <div
            class="absolute inset-y-0 rounded-[8px] border-2 border-[#007aff] bg-[#007aff]/6 transition-opacity duration-240 ease-out-expo dark:border-[#0a84ff] dark:bg-[#0a84ff]/10"
            :class="dropZone ? '' : 'opacity-0'"
            :style="dropZonePlace"
          />

          <div
            v-for="(pane, index) in panes"
            :key="index"
            class="absolute inset-y-0 flex flex-col overflow-hidden rounded-[8px] shadow-[0_1px_6px_rgb(0_0_0/0.18)]"
            :class="[
              state.drag && 'transition-[left,width] duration-240 ease-out-expo',
              state.landing && index === 0 && 'animate-demo-arrive',
            ]"
            :style="index === 0 ? leading : { left: across, width: half }"
          >
            <!-- A pane's header, which only a split shows while the toolbar is hidden -->
            <div
              v-if="isSplit"
              class="@container relative flex h-[32px] shrink-0 items-center justify-between border-b border-black/5 bg-[#eee] px-[5px] dark:border-white/8 dark:bg-[#2b2b2b]"
              :class="[dim, state.landing && 'animate-demo-header']"
            >
              <div class="flex gap-[4.75px]">
                <span class="opacity-45" :class="toolButton"><DemoGlyph name="back" class="size-[14px]" /></span>
                <span class="opacity-45" :class="toolButton"><DemoGlyph name="forward" class="size-[14px]" /></span>
                <span v-if="index === 0" class="@max-[230px]:hidden" :class="toolButton">
                  <DemoGlyph name="reload" class="size-[14px]" />
                </span>
              </div>
              <div
                class="absolute left-1/2 flex -translate-x-1/2 items-center gap-[5px] text-[13px] font-medium text-black/75 @max-[330px]:hidden dark:text-white/75"
              >
                <DemoGlyph name="link" class="size-[12px]" />
                {{ tabs[pane].host }}
              </div>
              <div class="flex gap-[4px]">
                <span
                  v-if="index === 0"
                  data-demo="split-button"
                  :class="[toolButton, (state.hover === 'split-button' || state.menu) && 'bg-black/8 dark:bg-white/12']"
                >
                  <DemoGlyph name="split" class="size-[15px]" />
                </span>
                <span :class="toolButton"><DemoGlyph name="close" class="size-[13px]" stroke-width="2.5" /></span>
              </div>
            </div>

            <div class="@container min-h-0 flex-1">
              <DemoWiki v-if="pane === 'cat' || pane === 'rabbit'" :name="pane" />
              <DemoPage v-else :name="pane === 'faqs' ? 'faqs' : 'home'" />
            </div>

            <!-- The focused pane's ring -->
            <div
              v-if="isSplit && index === 0"
              class="absolute inset-0 rounded-[8px] border-2 border-[#007aff] dark:border-[#0a84ff]"
            />
          </div>

          <!-- The bar between a split's pages -->
          <div
            v-if="isSplit"
            class="absolute top-1/2 left-1/2 h-[32px] w-[3px] -translate-1/2 rounded-full bg-black/8 dark:bg-white/10"
          />
        </div>

        <!-- The split button's menu -->
        <Transition leave-active-class="transition-opacity duration-150" leave-to-class="opacity-0">
          <div
            v-if="state.menu"
            class="absolute top-0 left-0 min-w-[170px] rounded-[10px] bg-[#f6f6f6]/97 p-[5px] text-[13px] whitespace-nowrap shadow-[0_10px_30px_rgb(0_0_0/0.25)] inset-ring-[0.5px] inset-ring-black/15 dark:bg-[#28282a]/97 dark:inset-ring-white/20"
            :style="{ translate: `${state.menu.x}px ${state.menu.y}px` }"
          >
            <template v-for="item in menuItems" :key="item.key">
              <div v-if="!item.label" class="mx-[9px] my-[5px] h-px bg-black/10 dark:bg-white/12" />
              <div
                v-else
                :data-demo="`menu:${item.key}`"
                class="flex h-[24px] items-center rounded-[6px] px-[9px]"
                :class="[
                  item.disabled && 'opacity-30',
                  !item.disabled && !state.blink && state.hover === `menu:${item.key}` && 'bg-[#007aff] text-white',
                ]"
              >
                {{ item.label }}
              </div>
            </template>
          </div>
        </Transition>

        <!-- The dragged tab's image: its row over the sidebar, a card over the
           page, held so that the pointer never covers its title. On the drop
           it dissolves into the pane that arrives. -->
        <Transition leave-active-class="animate-demo-leave">
          <div v-if="state.drag" ref="ghost" class="absolute top-0 left-0">
            <div
              class="flex overflow-hidden bg-white transition-[width,height,margin,border-radius,opacity,box-shadow] duration-240 ease-out-expo dark:bg-[#333]"
              :class="
                state.drag.zone === 'none'
                  ? '-mt-[18px] h-[36px] w-[calc(var(--side)*1px_-_16px)] items-center rounded-[10px] pl-[10px] opacity-85 shadow-[0_2px_8px_rgb(0_0_0/0.16)]'
                  : '-mt-[176px] h-[250px] w-[216px] flex-col items-center justify-center gap-[12px] rounded-[14px] shadow-[0_8px_28px_rgb(0_0_0/0.22)]'
              "
              :style="{ marginLeft: state.drag.zone === 'none' ? `${-state.drag.grip}px` : '-108px' }"
            >
              <img :src="tabs.cat.icon" alt="" class="size-[16px] shrink-0 rounded-[3px]" />
              <span
                class="truncate"
                :class="state.drag.zone === 'none' ? 'ml-[9px] text-[14px]' : 'max-w-[180px] text-[13px] font-bold'"
              >
                {{ tabs.cat.title }}
              </span>
            </div>
          </div>
        </Transition>

        <!-- The pointer -->
        <div
          ref="pointer"
          class="absolute top-0 left-0 translate-x-[calc(var(--w)*0.63px)] translate-y-[calc(var(--h)*0.8px)]"
        >
          <svg
            viewBox="-1 -1 15 22"
            class="h-[27px] w-[18.4px] origin-top-left drop-shadow-[0_1.5px_2px_rgb(0_0_0/0.35)] transition-transform duration-100"
            :class="state.pressed && 'scale-[0.86]'"
          >
            <path
              d="M0 0v16.9l4.35-3.75 3.05 6.95 2.95-1.3-3-6.75h5.65Z"
              fill="#000"
              stroke="#fff"
              stroke-width="1.2"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>
