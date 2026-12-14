<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();

const title = () => `${t("site.title")} · ${t("faqs.title")}`;
useHead({ title });
useSeoMeta({
  description: () => t("faqs.description"),
  ogTitle: title,
  ogDescription: () => t("faqs.description"),
});

const planned = ["sync", "theme", "groups", "sendTo", "widevine", "languages"] as const;
</script>

<template>
  <main class="flex flex-1 justify-center px-6 pt-8 pb-20 sm:px-8 sm:pt-20 sm:pb-28">
    <div class="w-full max-w-3xl">
      <h1 class="text-6xl font-bold tracking-tight hyphens-auto sm:text-8xl sm:tracking-[-0.035em]">
        {{ $t("faqs.title") }}
      </h1>
      <p class="mt-4 flex items-center gap-2.5 text-xl text-ink-faint">
        <UiIcon name="document" class="size-6" />
        {{ $t("faqs.updated") }}
      </p>

      <div class="mt-12">
        <FaqItem :question="$t('faqs.release.question')">
          <p>{{ $t("faqs.release.answer") }}</p>
        </FaqItem>

        <FaqItem :question="$t('faqs.planned.question')">
          <ul class="list-disc space-y-1 pl-6 marker:text-ink-faint">
            <li v-for="item in planned" :key="item">{{ $t(`faqs.planned.items.${item}`) }}</li>
          </ul>
        </FaqItem>

        <FaqItem :question="$t('faqs.account.question')">
          <p>{{ $t("faqs.account.answer") }}</p>
        </FaqItem>

        <FaqItem :question="$t('faqs.import.question')">
          <p>{{ $t("faqs.import.answer") }}</p>
        </FaqItem>

        <FaqItem :question="$t('faqs.drm.question')">
          <p>{{ $t("faqs.drm.answer") }}</p>
        </FaqItem>

        <FaqItem :question="$t('faqs.domainSubstitution.question', { domain: 'qjz9zk' })">
          <i18n-t keypath="faqs.domainSubstitution.answer" tag="p" scope="global">
            <template #domain>
              <code class="font-mono text-[0.9em]">qjz9zk</code>
            </template>
            <template #faq>
              <a :href="clair.ungoogledChromiumDomainFaq" target="_blank" rel="noopener noreferrer" class="text-link">{{
                $t("faqs.domainSubstitution.faq")
              }}</a>
            </template>
          </i18n-t>
        </FaqItem>

        <FaqItem :question="$t('faqs.bug.question')">
          <i18n-t keypath="faqs.bug.answer" tag="p" scope="global">
            <template #email>
              <a :href="`mailto:${clair.feedbackEmail}`" class="text-link">{{ $t("faqs.bug.email") }}</a>
            </template>
          </i18n-t>
        </FaqItem>

        <FaqItem :question="$t('faqs.security.question')">
          <i18n-t keypath="faqs.security.answer" tag="p" scope="global">
            <template #advisory>
              <a :href="clair.securityAdvisory" target="_blank" rel="noopener noreferrer" class="text-link">{{
                $t("faqs.security.advisory")
              }}</a>
            </template>
            <template #policy>
              <a :href="clair.securityPolicy" target="_blank" rel="noopener noreferrer" class="text-link">{{
                $t("faqs.security.policy")
              }}</a>
            </template>
          </i18n-t>
        </FaqItem>

        <FaqItem :question="$t('faqs.developed.question')">
          <i18n-t keypath="faqs.developed.answer" tag="p" scope="global">
            <template #openspec>
              <a :href="clair.specs" target="_blank" rel="noopener noreferrer" class="text-link">{{
                $t("faqs.developed.openspec")
              }}</a>
            </template>
            <template #adrs>
              <a :href="clair.adrs" target="_blank" rel="noopener noreferrer" class="text-link">{{
                $t("faqs.developed.adrs")
              }}</a>
            </template>
          </i18n-t>
        </FaqItem>

        <FaqItem :question="$t('faqs.mascot.question')">
          <i18n-t keypath="faqs.mascot.answer" tag="p" scope="global">
            <template #cabbit>
              <a :href="clair.cabbit" target="_blank" rel="noopener noreferrer" class="text-link">{{
                $t("faqs.mascot.cabbit")
              }}</a>
            </template>
          </i18n-t>
        </FaqItem>

        <FaqItem :question="$t('faqs.private.question')" icon="lock">
          <i18n-t keypath="faqs.private.answer" tag="p" scope="global">
            <template #ungoogled>
              <a :href="clair.ungoogledChromium" target="_blank" rel="noopener noreferrer" class="text-link">{{
                $t("faqs.private.ungoogled")
              }}</a>
            </template>
          </i18n-t>
        </FaqItem>

        <FaqItem :question="$t('faqs.data.question')" icon="lock">
          <i18n-t keypath="faqs.data.answer" tag="p" scope="global">
            <template #policy>
              <NuxtLink :to="localePath('/privacy')" class="text-link">{{ $t("faqs.data.policy") }}</NuxtLink>
            </template>
          </i18n-t>
        </FaqItem>
      </div>

      <div class="mt-12 pt-6">
        <h2 class="text-2xl font-bold">{{ $t("faqs.more.question") }}</h2>
        <i18n-t
          keypath="faqs.more.answer"
          tag="p"
          scope="global"
          class="mt-3 max-w-2xl text-xl leading-normal text-ink-soft"
        >
          <template #contact>
            <a :href="`mailto:${clair.feedbackEmail}`" class="text-link">{{ $t("faqs.more.contact") }}</a>
          </template>
        </i18n-t>
      </div>
    </div>
  </main>
</template>
