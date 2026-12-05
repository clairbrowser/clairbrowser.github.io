<!-- The download link. "solid" is the page's primary action; "tinted" is the
     quieter copy in the header. On hover the arrow drops into its tray.

     The link itself goes to the latest release's page on GitHub, so it works
     without JavaScript. A click asks GitHub which release is the latest and
     starts that release's disk image downloading, so a new release needs no
     change to the site. Nothing is requested until the click. -->
<script setup lang="ts">
withDefaults(defineProps<{ variant?: "solid" | "tinted" }>(), { variant: "solid" });

interface Release {
  assets?: { name: string; browser_download_url: string }[];
}

// True from a click until its download has started, so a double click starts one.
let pending = false;

async function download(event: MouseEvent) {
  // A click with a modifier key opens the release page as an ordinary link.
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (pending) return;
  pending = true;

  let url: string = clair.download;
  try {
    const response = await fetch(clair.latestRelease, { headers: { Accept: "application/vnd.github+json" } });
    if (response.ok) {
      const release = (await response.json()) as Release;
      const image = release.assets?.find((asset) => asset.name.endsWith(".dmg"));
      if (image) url = image.browser_download_url;
    }
  } catch {
    // GitHub could not be reached: fall back to the release page.
  }
  window.location.href = url;
  pending = false;
}
</script>

<template>
  <a
    :href="clair.download"
    class="group inline-flex h-15 items-center gap-3 rounded-2xl pr-6 pl-5 text-lg font-bold whitespace-nowrap transition duration-300 ease-out-expo motion-safe:active:scale-[0.98]"
    :class="
      variant === 'solid'
        ? 'bg-ink text-ground shadow-xl shadow-ink/25 motion-safe:hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-ink/30 dark:shadow-black/40 dark:hover:shadow-black/50'
        : 'bg-ink/6 text-ink hover:bg-ink/10'
    "
    @click="download"
  >
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.25"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      class="size-6"
    >
      <path
        d="M12 4v10m0 0-4-4m4 4 4-4"
        class="transition-transform duration-300 ease-out-expo motion-safe:group-hover:translate-y-0.5"
      />
      <path d="M5 16v1.5A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5V16" />
    </svg>
    {{ $t("nav.download") }}
  </a>
</template>
