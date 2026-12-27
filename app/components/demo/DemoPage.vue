<!-- One of this site's own pages inside the window on the stage, drawn small
     with the site's own strings, as Clair shows clairbrowser.com. A page lays
     itself out for the width of its card, as a real page does. The highlighter
     is already drawn: a page that is only switched to doesn't load again.

     Sizes are in px, not rem: the window is a picture, drawn at one size and
     scaled as a whole. -->
<script setup lang="ts">
defineProps<{ name: "home" | "faqs" }>();

const questions = ["why", "release", "account", "import", "private", "bug", "security", "developed"] as const;
</script>

<template>
  <div class="flex h-full flex-col bg-ground text-ink">
    <div class="flex h-[42px] shrink-0 items-center justify-between px-[16px]">
      <div class="flex items-center gap-[6px]">
        <img src="/favicon.png" alt="" class="size-[20px]" />
        <span class="text-[12.5px] font-bold">{{ $t("site.name") }}</span>
        <span class="mb-[8px] rounded-[3px] bg-ink/6 px-[3px] py-px text-[6.5px] font-bold tracking-wide text-ink-soft">
          {{ $t("nav.beta") }}
        </span>
      </div>
      <div class="flex items-center gap-[12px] text-[9.5px] font-bold whitespace-nowrap">
        <span class="@max-[500px]:hidden">{{ $t("nav.faqs") }}</span>
        <span class="flex h-[28px] items-center gap-[5px] rounded-[8px] bg-ink/6 pr-[10px] pl-[8px]">
          <DemoGlyph name="tray" class="size-[12px]" />
          {{ $t("nav.download") }}
        </span>
      </div>
    </div>

    <div v-if="name === 'home'" class="flex min-h-0 flex-1 flex-col items-center px-[20px] text-center">
      <div
        class="mt-[22px] text-[46px] leading-none font-bold tracking-[-0.035em] text-balance @max-[500px]:text-[32px]"
      >
        <i18n-t keypath="home.headline" scope="global">
          <template #break><br /></template>
          <template #mark>
            <mark class="highlight before:animate-none!">{{ $t("home.headlineMark") }}</mark>
          </template>
        </i18n-t>
      </div>
      <i18n-t
        keypath="home.lede"
        tag="div"
        scope="global"
        class="mt-[13px] text-[12px] font-medium text-balance text-ink-soft"
      >
        <template #stability>
          <span class="underline decoration-ink/30 decoration-[0.1em] underline-offset-[0.2em]">{{
            $t("home.ledeStability")
          }}</span>
        </template>
      </i18n-t>
      <div class="mt-[15px] flex items-center gap-[10px] text-[9.5px] font-bold whitespace-nowrap">
        <span class="flex h-[30px] items-center gap-[5px] rounded-[8px] bg-ink pr-[11px] pl-[9px] text-ground">
          <DemoGlyph name="tray" class="size-[12px]" />
          {{ $t("nav.download") }}
        </span>
        <span
          class="flex h-[30px] items-center gap-[6px] rounded-[8px] bg-ink/6 pr-[7px] pl-[10px] @max-[500px]:hidden"
        >
          {{ $t("home.source") }}
          <span class="rounded-[4px] bg-ink px-[4px] py-[2px] text-[7px] tracking-wide text-ground">
            {{ $t("home.license") }}
          </span>
        </span>
      </div>
      <div class="mt-[11px] text-[7.5px] font-bold text-ink-faint">{{ $t("home.requirements") }}</div>
      <div class="wallpaper relative mt-[24px] w-[86%] flex-1 overflow-hidden rounded-t-[20px] @max-[500px]:w-full">
        <div class="absolute top-[13%] left-[8%] h-full w-[84%] rounded-t-[8px] bg-ground/75" />
      </div>
    </div>

    <div v-else class="mx-auto w-full max-w-[440px] px-[20px] pt-[26px]">
      <div
        class="text-[46px] leading-none font-bold tracking-[-0.035em] wrap-break-word text-balance @max-[500px]:text-[32px]"
      >
        {{ $t("faqs.title") }}
      </div>
      <div class="mt-[11px] text-[8px] font-bold text-ink-faint">{{ $t("faqs.updated") }}</div>

      <div class="mt-[18px]">
        <div
          v-for="question in questions"
          :key="question"
          class="flex items-center gap-[9px] border-t-2 border-ink/8 py-[10px] text-[12.5px] leading-tight font-bold first:border-t-0"
        >
          <DemoGlyph name="plus" class="size-[11px] shrink-0 text-ink-faint" />
          {{ $t(`faqs.${question}.question`) }}
        </div>
      </div>
    </div>
  </div>
</template>
