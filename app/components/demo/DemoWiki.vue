<!-- A Wikipedia article inside the window on the stage, laid out as
     en.wikipedia.org lays it out, in its light and dark colours. It follows the
     width of its card: in a wide card the infobox floats beside the text, and
     in a split's narrow pane it sits above the text.
     The text and photographs are in app/utils/demoPages.ts.

     Sizes are in px, not rem: the window is a picture, drawn at one size and
     scaled as a whole. -->
<script setup lang="ts">
const props = defineProps<{ name: "cat" | "rabbit" }>();

const article = computed(() => demoArticles[props.name]);

const link = "text-[#3366cc] dark:text-[#88a3e8]";
</script>

<template>
  <div
    class="h-full overflow-hidden bg-white px-[22px] font-[Helvetica_Neue,Helvetica,Arial,sans-serif] text-[16px] leading-[1.6] text-[#202122] @max-[450px]:px-[14px] dark:bg-[#101418] dark:text-[#eaecf0]"
  >
    <div class="flex h-[64px] items-center gap-[18px] whitespace-nowrap @max-[450px]:h-[52px] @max-[450px]:gap-[12px]">
      <svg viewBox="0 0 20 20" fill="currentColor" class="size-[20px] shrink-0">
        <path d="M1 3h18v2H1zm0 6h18v2H1zm0 6h18v2H1z" />
      </svg>
      <div class="font-[Linux_Libertine,Georgia,Times,serif] leading-none">
        <div class="text-[23px]">W<span class="text-[18px]">IKIPEDI</span>A</div>
        <div class="mt-[3px] text-[9.5px] tracking-[0.02em]">The Free Encyclopedia</div>
      </div>
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        class="ml-auto size-[20px] shrink-0 @max-[330px]:hidden"
      >
        <circle cx="8" cy="8" r="6" />
        <path d="m12.5 12.5 6 6" />
      </svg>
    </div>

    <div class="mt-[12px] flex items-end justify-between border-b border-[#a2a9b1] pb-[3px] dark:border-[#54595d]">
      <div class="flex items-center gap-[14px]">
        <svg viewBox="0 0 20 20" fill="currentColor" class="size-[20px] shrink-0 @max-[450px]:hidden">
          <path d="M5 4h14v2H5zm0 5h14v2H5zm0 5h14v2H5zM1 4h2v2H1zm0 5h2v2H1zm0 5h2v2H1z" />
        </svg>
        <span class="font-[Linux_Libertine,Georgia,Times,serif] text-[28.8px] leading-[1.25]">{{ article.title }}</span>
      </div>
      <span class="pb-[5px] text-[14px] font-bold whitespace-nowrap @max-[450px]:hidden" :class="link">
        {{ article.languages }}
      </span>
    </div>

    <div
      class="flex justify-between border-b border-[#c8ccd1] text-[14px] whitespace-nowrap @max-[330px]:hidden dark:border-[#54595d]"
    >
      <div class="flex gap-[16px]">
        <span class="-mb-px border-b-2 border-current py-[5px]">Article</span>
        <span class="py-[5px]" :class="link">Talk</span>
      </div>
      <div class="flex gap-[16px]">
        <span class="-mb-px border-b-2 border-current py-[5px]">Read</span>
        <span class="py-[5px] @max-[450px]:hidden" :class="link">View source</span>
        <span class="py-[5px] @max-[450px]:hidden" :class="link">View history</span>
      </div>
    </div>

    <div class="mt-[8px] text-[14px] @max-[450px]:hidden">From Wikipedia, the free encyclopedia</div>

    <div class="mt-[10px] pl-[26px] italic @max-[450px]:hidden dark:bg-white/4">
      <div v-for="note in article.notes" :key="note">
        <span v-for="(run, index) in demoRuns(note)" :key="index" :class="run.link && link">{{ run.text }}</span>
      </div>
    </div>

    <div class="mt-[12px] @max-[450px]:mt-[10px] @max-[450px]:flex @max-[450px]:flex-col">
      <div
        class="float-right mb-[10px] ml-[20px] w-[283px] border border-[#a2a9b1] bg-[#f8f9fa] p-[6px] text-center text-[14px] leading-[1.5] @max-[620px]:w-[230px] @max-[450px]:float-none @max-[450px]:mx-auto @max-[450px]:w-full @max-[450px]:max-w-[283px] dark:border-[#54595d] dark:bg-transparent"
      >
        <div class="bg-[#ebebd2] px-[4px] pt-[3px] pb-[6px] font-bold dark:bg-transparent">
          <div class="text-[15.5px]">{{ article.title }}</div>
          <div>
            <span v-for="(run, index) in demoRuns(article.range)" :key="index" :class="run.link && link">
              {{ run.text }}
            </span>
          </div>
          <div
            class="mx-auto mt-[4px] flex h-[19px] w-[94%] border-b border-black text-[10px] leading-[19px] text-white"
          >
            <span
              v-for="period in demoPeriods"
              :key="period.name"
              class="min-w-0 overflow-hidden"
              :style="{ flexGrow: period.grow, flexBasis: 0, backgroundColor: period.color }"
            >
              {{ period.name }}
            </span>
          </div>
          <div v-if="article.age" class="mt-[18px]">
            <span v-for="(run, index) in demoRuns(article.age)" :key="index" :class="run.link && link">
              {{ run.text }}
            </span>
          </div>
        </div>
        <div class="mt-[5px] flex gap-[4px]">
          <img
            v-for="photo in article.photos"
            :key="photo.src"
            :src="photo.src"
            alt=""
            decoding="sync"
            class="h-auto min-w-0"
            :style="{
              flexGrow: (10 * photo.width) / photo.height,
              flexBasis: 0,
              aspectRatio: `${photo.width} / ${photo.height}`,
            }"
          />
        </div>
        <div v-if="article.caption" class="pt-[4px] font-normal">
          <span
            v-for="(run, index) in demoRuns(article.caption)"
            :key="index"
            :class="[run.link && link, run.italic && 'italic']"
          >
            {{ run.text }}
          </span>
        </div>
      </div>

      <p v-for="(paragraph, order) in article.paragraphs" :key="order" class="mb-[12px] text-wrap">
        <span
          v-for="(run, index) in demoRuns(paragraph)"
          :key="index"
          :class="[run.link && link, run.bold && 'font-bold', run.italic && 'italic']"
        >
          {{ run.text }}
        </span>
      </p>
    </div>
  </div>
</template>
