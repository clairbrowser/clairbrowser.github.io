<!-- One question, closed until it is opened. It is a native <details>, so it
     works without JavaScript and a browser's find-in-page opens it. Every
     question shares one name, so opening one closes the other.

     With JavaScript, the answer's height eases open and shut:
     the answer fades in once the height is under way, and
     fades out quickly as it closes. The script then keeps one question open
     itself, so a question that is closing can finish its animation.

     Each question has an `id`, so a link can point at it: the page opens the
     question its address names, and opening one puts it in the address. -->
<script lang="ts">
// Every mounted question's close(), so opening one can close the others.
const items = new Set<() => void>();
</script>

<script setup lang="ts">
// `id` is the question's fragment in the page's address, the same in every
// language. `icon` names an icon shown at the far end of the question.
const props = defineProps<{ id: string; question: string; icon?: "lock" }>();

const DURATION = 300;
const EASING = "cubic-bezier(0.4, 0, 0.2, 1)";

const details = ref<HTMLDetailsElement>();
const body = ref<HTMLElement>();
const answer = ref<HTMLElement>();

// Whether the question shows as open: true as soon as it starts opening, and
// false as soon as it starts closing.
const expanded = ref(false);
// Once the script runs, it keeps one question open instead of the browser.
const enhanced = ref(false);

let animations: Animation[] = [];
// True while the answer is animating shut. `open` stays true until it ends.
let closing = false;

// Stops a running animation, leaving the answer where it was.
function stop() {
  const height = body.value!.getBoundingClientRect().height;
  const opacity = getComputedStyle(answer.value!).opacity;
  for (const animation of animations) animation.cancel();
  animations = [];
  closing = false;
  return { height, opacity };
}

function reducedMotion() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function open() {
  const el = details.value!;
  const from = stop();
  // Reopened while it was still closing, it turns back from where it is.
  const resuming = el.open;
  expanded.value = true;
  el.open = true;
  if (reducedMotion()) return;

  const to = body.value!.scrollHeight;
  animations = [
    body.value!.animate(
      [
        { height: `${resuming ? from.height : 0}px`, overflow: "hidden" },
        { height: `${to}px`, overflow: "hidden" },
      ],
      { duration: DURATION, easing: EASING },
    ),
    answer.value!.animate([{ opacity: resuming ? from.opacity : 0 }, { opacity: 1 }], {
      duration: DURATION,
      delay: resuming ? 0 : DURATION / 2,
      easing: EASING,
      fill: "backwards",
    }),
  ];
}

function close() {
  const el = details.value!;
  if (!el.open) return;
  expanded.value = false;
  if (reducedMotion()) {
    el.open = false;
    return;
  }

  const from = stop();
  closing = true;
  const height = body.value!.animate(
    [
      { height: `${from.height}px`, overflow: "hidden" },
      { height: "0px", overflow: "hidden" },
    ],
    { duration: DURATION, easing: EASING, fill: "forwards" },
  );
  animations = [
    height,
    answer.value!.animate([{ opacity: from.opacity }, { opacity: 0 }], {
      duration: (DURATION * 2) / 3,
      easing: EASING,
      fill: "forwards",
    }),
  ];
  height.onfinish = () => {
    el.open = false;
    stop();
  };
}

// Whether the page's address names this question.
function addressed() {
  return location.hash === `#${props.id}`;
}

// Puts the open question in the address, or takes it out, without adding to
// the history or scrolling. The router's state stays as it was.
function setAddress(named: boolean) {
  const url = named ? `#${props.id}` : location.pathname + location.search;
  history.replaceState(history.state, "", url);
}

function onClick(event: MouseEvent) {
  event.preventDefault();
  if (expanded.value) {
    if (addressed()) setAddress(false);
    close();
  } else {
    for (const other of items) if (other !== close) other();
    open();
    setAddress(true);
  }
}

// The address comes to name this question, as it does on Back or when a
// visitor edits it.
function onAddressed() {
  if (expanded.value) return;
  for (const other of items) if (other !== close) other();
  open();
}

function onHashChange() {
  if (addressed()) onAddressed();
}

// A link on the page itself changes the router's fragment. The router's is
// also the one to read on a page's first load, when it takes the fragment out
// of the address for a moment, while the questions mount.
const router = useRouter();
watch(
  () => router.currentRoute.value.hash,
  (hash) => {
    if (hash === `#${props.id}` && details.value) onAddressed();
  },
);

// The browser can open it too, as find-in-page does, and then the open one
// closes as it would on a click. open() and close() set `expanded` before
// they change `open`, so a toggle they cause never gets this far. The browser
// fires toggles later, so one from opening can arrive after the item has
// started to close; while it is closing, toggles are ignored.
function onToggle() {
  const isOpen = details.value!.open;
  if (closing || isOpen === expanded.value) return;
  expanded.value = isOpen;
  if (isOpen) for (const other of items) if (other !== close) other();
}

onMounted(() => {
  items.add(close);
  enhanced.value = true;
  // A link to this question arrives with it open.
  if (addressed() || router.currentRoute.value.hash === `#${props.id}`) details.value!.open = true;
  expanded.value = details.value!.open;
  addEventListener("hashchange", onHashChange);
});
onBeforeUnmount(() => {
  items.delete(close);
  removeEventListener("hashchange", onHashChange);
});
</script>

<template>
  <details
    :id="id"
    ref="details"
    :name="enhanced ? undefined : 'faq'"
    class="group scroll-mt-24 border-b-2 border-ink/8 last:border-b-0"
    @toggle="onToggle"
  >
    <summary
      class="flex cursor-pointer list-none items-start gap-4 rounded-xl pt-6 pb-7 select-none [&::-webkit-details-marker]:hidden"
      @click="onClick"
    >
      <span
        class="flex h-8 shrink-0 items-center transition-colors duration-300"
        :class="expanded ? 'text-ink' : 'text-ink-faint'"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.25"
          stroke-linecap="round"
          aria-hidden="true"
          class="size-6"
        >
          <path
            d="M5 12h14"
            class="origin-center transition-transform duration-300"
            :class="expanded ? 'rotate-180' : ''"
          />
          <path
            d="M12 5v14"
            class="origin-center transition-transform duration-300"
            :class="expanded ? 'scale-0 rotate-80' : ''"
          />
        </svg>
      </span>
      <!-- min-w-0 lets a word longer than the line break, as it must in Russian
           and Dutch on the narrowest phones, which hyphenate it. -->
      <h2 class="min-w-0 grow text-2xl font-bold max-[22.5rem]:hyphens-auto">{{ question }}</h2>
      <span v-if="icon" class="flex h-8 shrink-0 items-center pr-1.5 text-ink-faint">
        <UiIcon :name="icon" class="size-6" />
      </span>
    </summary>
    <div ref="body">
      <div ref="answer" class="max-w-[44.5rem] space-y-3 pb-8 pl-10 text-xl leading-normal text-ink-soft">
        <slot />
      </div>
    </div>
  </details>
</template>
