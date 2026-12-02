<!--
  The landing page. Every string comes from i18n/locales/; the lists below name
  the entries each section shows, in order. Picture areas are empty until a
  capture's path is passed to their PictureSlot.
-->
<script setup lang="ts">
import wordmarkUrl from "~/assets/brand/wordmark.svg";
import wordmarkWhiteUrl from "~/assets/brand/wordmark-white.svg";

const sections = ["welcome", "privacy", "native", "coming", "about", "questions"];

const { t } = useI18n();

// Each tour shows one picture at a time, changing as the visitor scrolls.
const stances = computed(() =>
  (
    [
      { id: "ai", kind: "bar" },
      { id: "passwords", kind: "window" },
      { id: "tracking", kind: "window" },
    ] as const
  ).map((stance) => ({
    ...stance,
    tone: "sky" as const,
    what: t(`slot.${stance.id}`),
    title: t(`privacy.items.${stance.id}.title`),
    body: t(`privacy.items.${stance.id}.body`),
  })),
);
const features = computed(() =>
  (
    [
      { id: "spaces", tone: "lilac", kind: "window" },
      { id: "pinned", tone: "rose", kind: "window" },
      { id: "peek", tone: "lilac", kind: "sheet" },
      { id: "command", tone: "rose", kind: "bar" },
      { id: "rules", tone: "lilac", kind: "window" },
      { id: "extensions", tone: "rose", kind: "sheet" },
    ] as const
  ).map((feature) => ({
    ...feature,
    what: t(`slot.${feature.id}`),
    title: t(`native.features.${feature.id}.title`),
    body: t(`native.features.${feature.id}.body`),
  })),
);
const contacts = ["extensions", "certificates", "search", "updates"] as const;
const craft = [
  { id: "specs", href: links.specs },
  { id: "tests", href: links.quality },
] as const;
const upcoming = ["folders", "split", "switcher", "import", "autoclose"] as const;
const story = ["one", "two", "three", "four", "five"] as const;
const questions = [
  "free",
  "macs",
  "daily",
  "extensions",
  "google",
  "passwords",
  "import",
  "updates",
  "company",
] as const;

const version = release.version;
const downloadUrl = release.downloadUrl;
</script>

<template>
  <div>
    <SiteNav :sections="sections" />

    <main>
      <section id="welcome" class="welcome">
        <div class="wrap">
          <h1>{{ $t("welcome.title") }}</h1>
          <p class="definition">
            <i lang="fr">{{ $t("welcome.word") }}</i>
            <span class="definition__note">{{ $t("welcome.ipa") }}</span>
            <span class="definition__note">{{ $t("welcome.origin") }}</span>
            <span>{{ $t("welcome.meaning") }}</span>
          </p>
          <p class="lead welcome__lead">{{ $t("welcome.lead") }}</p>

          <div class="welcome__actions">
            <a class="button" :href="downloadUrl">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M10 3v10m0 0 4-4m-4 4-4-4M4 16.5h12" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              {{ $t("welcome.download") }}
            </a>
            <a class="text-link" :href="links.repo">{{ $t("welcome.source") }}</a>
          </div>
          <ul class="welcome__requirements">
            <li>{{ $t("welcome.requirements.version", { version }) }}</li>
            <li>{{ $t("welcome.requirements.chip") }}</li>
            <li>{{ $t("welcome.requirements.system") }}</li>
            <li>{{ release.size }}</li>
          </ul>
          <p class="welcome__signed">{{ $t("welcome.signed") }}</p>

          <div class="welcome__picture">
            <PictureSlot tone="clear" ratio="16 / 9" :what="$t('slot.hero')" mark />
          </div>
        </div>
      </section>

      <section id="privacy" class="section wrap">
        <header class="head">
          <h2>{{ $t("privacy.title") }}</h2>
          <p class="lead">{{ $t("privacy.lead") }}</p>
        </header>

        <PictureTour :items="stances" />

        <div class="contacts">
          <h3>{{ $t("privacy.contacts.title") }}</h3>
          <p class="muted">{{ $t("privacy.contacts.lead", { version }) }}</p>
          <table>
            <thead>
              <tr>
                <th scope="col">{{ $t("privacy.contacts.what") }}</th>
                <th scope="col">{{ $t("privacy.contacts.where") }}</th>
                <th scope="col">{{ $t("privacy.contacts.sent") }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="id in contacts" :key="id">
                <th scope="row">{{ $t(`privacy.contacts.rows.${id}.what`) }}</th>
                <td>{{ $t(`privacy.contacts.rows.${id}.where`) }}</td>
                <td class="muted">{{ $t(`privacy.contacts.rows.${id}.sent`) }}</td>
              </tr>
            </tbody>
          </table>
          <p class="contacts__sources muted">
            {{ $t("privacy.contacts.sources") }}
            <a class="text-link" :href="links.changelog">{{ $t("privacy.contacts.changelog") }}</a>,
            <a class="text-link" :href="links.updates">{{ $t("privacy.contacts.updates") }}</a>.
          </p>
        </div>
      </section>

      <section id="native" class="section wrap">
        <header class="head">
          <h2>{{ $t("native.title") }}</h2>
          <p class="lead">{{ $t("native.lead") }}</p>
        </header>
        <PictureSlot tone="lilac" ratio="5 / 2" :what="$t('slot.native')" />

        <header class="head head--sub">
          <h3 class="head__title">{{ $t("native.workflow.title") }}</h3>
          <p class="lead">{{ $t("native.workflow.lead", { version }) }}</p>
        </header>
        <PictureTour :items="features" side="left" heading="h4" />

        <header class="head head--sub">
          <h3 class="head__title">{{ $t("native.craft.title") }}</h3>
          <p class="lead">{{ $t("native.craft.lead") }}</p>
        </header>
        <div class="craft">
          <article v-for="item in craft" :key="item.id" class="craft__item">
            <h4>{{ $t(`native.craft.${item.id}.title`) }}</h4>
            <p class="muted">{{ $t(`native.craft.${item.id}.body`) }}</p>
            <p><a class="text-link" :href="item.href">{{ $t(`native.craft.${item.id}.link`) }}</a></p>
          </article>
        </div>
      </section>

      <section id="coming" class="section wrap split">
        <header class="split__head">
          <h2>{{ $t("coming.title") }}</h2>
          <p class="lead">{{ $t("coming.lead", { version }) }}</p>
        </header>
        <div>
          <ul class="rows">
            <li v-for="id in upcoming" :key="id" class="row">
              <h3>{{ $t(`coming.items.${id}.title`) }}</h3>
              <p class="muted">{{ $t(`coming.items.${id}.body`) }}</p>
            </li>
          </ul>
          <p class="split__more">
            <a class="text-link" :href="links.unreleased">{{ $t("coming.source") }}</a>
          </p>
        </div>
      </section>

      <section id="about" class="section wrap about">
        <div class="about__card">
          <PictureSlot tone="sun" kind="card" ratio="4 / 5" :what="$t('slot.card')" />
        </div>
        <div class="about__story">
          <h2>{{ $t("about.title") }}</h2>
          <p v-for="id in story" :key="id" :class="{ about__aside: id === 'three' }">
            {{ $t(`about.paragraphs.${id}`) }}
          </p>
        </div>
      </section>

      <section id="questions" class="section wrap split">
        <header class="split__head">
          <h2>{{ $t("questions.title") }}</h2>
        </header>
        <div class="rows">
          <details v-for="id in questions" :key="id" class="row question">
            <summary>
              <h3>{{ $t(`questions.items.${id}.q`) }}</h3>
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M10 4v12M4 10h12" stroke-linecap="round" />
              </svg>
            </summary>
            <p class="muted">{{ $t(`questions.items.${id}.a`, { version }) }}</p>
          </details>
        </div>
      </section>
    </main>

    <footer class="wrap footer">
      <div class="source">
        <h2>{{ $t("source.title") }}</h2>
        <p class="lead">{{ $t("source.lead") }}</p>
        <div class="source__actions">
          <a class="button" :href="links.repo">
            {{ $t("source.repo") }}
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M7 13 13.5 6.5M8 6h6v6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
          <a class="text-link" :href="downloadUrl">{{ $t("welcome.download") }}</a>
        </div>
      </div>

      <div class="colophon">
        <picture>
          <source :srcset="wordmarkWhiteUrl" media="(prefers-color-scheme: dark)" />
          <img :src="wordmarkUrl" :alt="$t('site.name')" width="128" height="24" />
        </picture>
        <div class="colophon__text muted">
          <p>{{ $t("colophon.licence") }}</p>
          <p>
            {{ $t("colophon.credits") }}
            <a class="text-link" :href="links.credits">{{ $t("colophon.creditsLink") }}</a>
          </p>
          <p>{{ $t("colophon.site") }}</p>
          <p>{{ $t("colophon.arc") }}</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* Welcome */
/* Dawn: the sky of the mark runs down this section and ends in the colour the
   rest of the page stands on. */
.welcome {
  padding-block: clamp(7.5rem, 5rem + 9vw, 10.5rem) clamp(1.5rem, 1rem + 3vw, 3.5rem);
  background: linear-gradient(180deg, var(--dawn-1) 0%, var(--dawn-2) 38%, var(--dawn-3) 70%, var(--dawn-4) 100%);
  text-align: center;
}

h1 {
  font-size: clamp(3.25rem, 1.6rem + 7vw, 6rem);
  letter-spacing: -0.035em;
  line-height: 1;
}

.definition {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: baseline;
  gap: 0.25rem 0.8rem;
  margin-top: 1.5rem;
  font-family: var(--serif);
  font-size: clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem);
  font-weight: 300;
  line-height: 1.3;
}

.definition__note {
  color: var(--ink-soft);
  font-family: var(--sans);
  font-size: 0.9375rem;
  font-weight: 400;
}

.welcome__lead {
  margin: 1.25rem auto 0;
  max-width: 30em;
}

.welcome__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 1rem 1.75rem;
  margin-top: 2.25rem;
}

/* Each requirement stays whole; a dot separates them only while they share a line. */
.welcome__requirements {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.1rem 0;
  margin-top: 1.25rem;
  color: var(--ink-soft);
  font-size: 0.9375rem;
  line-height: 1.6;
}

.welcome__requirements li {
  white-space: nowrap;
}

.welcome__requirements li + li::before {
  content: "·";
  margin-inline: 0.5em;
}

.welcome__signed {
  color: var(--ink-soft);
  font-size: 0.9375rem;
  line-height: 1.6;
  text-wrap: balance;
}

.welcome__picture {
  margin-top: clamp(3rem, 2rem + 4vw, 5rem);
  animation: rise 1.1s var(--ease) both;
}

@keyframes rise {
  from {
    opacity: 0.35;
    transform: translateY(2.5rem) scale(0.98);
  }
}

/* Section headings */
.head {
  display: grid;
  gap: 1.5rem;
  margin-bottom: clamp(2.5rem, 2rem + 2.5vw, 4rem);
}

.head h2 {
  max-width: 17em;
}

.head--sub {
  margin-top: clamp(4.5rem, 3rem + 5vw, 7rem);
  gap: 1rem;
}

.head__title {
  font-size: clamp(1.875rem, 1.4rem + 2vw, 2.75rem);
  font-weight: 300;
  letter-spacing: -0.02em;
}

/* Privacy */
.contacts {
  margin-top: clamp(3.5rem, 2.5rem + 4vw, 6rem);
  padding: clamp(1.5rem, 0.8rem + 3vw, 3.5rem);
  border-radius: clamp(1.25rem, 0.9rem + 1.4vw, 2rem);
  background: var(--bg-soft);
}

.contacts h3 + p {
  margin-top: 0.5rem;
}

table {
  width: 100%;
  margin-top: 2rem;
  border-collapse: collapse;
  font-size: 1rem;
  line-height: 1.5;
  text-align: left;
  font-variant-numeric: tabular-nums;
}

th,
td {
  padding: 1.1rem 1.5rem 1.1rem 0;
  border-top: 1px solid var(--line-strong);
  vertical-align: top;
}

thead th {
  padding-block: 0 0.6rem;
  border-top: 0;
  color: var(--ink-soft);
  font-size: 0.875rem;
  font-weight: 500;
}

tbody th {
  width: 22%;
  font-weight: 600;
}

tbody td:nth-child(2) {
  width: 26%;
}

td:last-child,
th:last-child {
  padding-right: 0;
}

.contacts__sources {
  margin-top: 1.5rem;
  font-size: 0.9375rem;
}

/* Native */
.craft__item h4 {
  font-family: var(--serif);
  font-size: clamp(1.5rem, 1.25rem + 1vw, 1.875rem);
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: -0.015em;
  text-wrap: balance;
}

.craft {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2.5rem clamp(1.25rem, 0.5rem + 3vw, 3rem);
  padding-top: clamp(1.75rem, 1.4rem + 1.5vw, 2.5rem);
  border-top: 1px solid var(--line);
}

.craft__item {
  display: grid;
  align-content: start;
  gap: 0.75rem;
  max-width: 32em;
}

/* Coming next and Questions share one layout: the heading stays put on the
   left while the list runs past it. */
.split {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 2rem clamp(1.5rem, 0.5rem + 4vw, 5rem);
  align-items: start;
}

.split__head {
  position: sticky;
  top: 6.5rem;
  display: grid;
  gap: 1.5rem;
}

.rows {
  border-bottom: 1px solid var(--line);
}

.row {
  display: grid;
  gap: 0.6rem;
  padding-block: 1.6rem;
  border-top: 1px solid var(--line);
}

.row p {
  max-width: 34em;
}

.split__more {
  margin-top: 1.5rem;
}

/* About */
.about {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
  gap: 2.5rem clamp(1.5rem, 0.5rem + 5vw, 6rem);
  align-items: start;
}

.about__card {
  position: sticky;
  top: 6.5rem;
}

.about__story {
  display: grid;
  gap: 1.4rem;
  max-width: 36rem;
}

.about__story h2 {
  margin-bottom: 0.75rem;
}

.about__story p {
  font-family: var(--serif);
  font-size: clamp(1.1875rem, 1.1rem + 0.5vw, 1.375rem);
  font-weight: 300;
  line-height: 1.55;
}

.about__story .about__aside {
  font-style: italic;
}

/* Questions */
.question {
  display: block;
  padding-block: 0;
}

summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding-block: 1.4rem;
  cursor: pointer;
  list-style: none;
}

summary::-webkit-details-marker {
  display: none;
}

summary svg {
  flex: none;
  width: 1.25rem;
  height: 1.25rem;
  color: var(--ink-soft);
  transition: transform 0.4s var(--ease);
}

summary:hover svg {
  color: var(--action);
}

.question[open] summary svg {
  transform: rotate(45deg);
}

.question p {
  padding-bottom: 1.6rem;
}

/* Where the browser can animate to an automatic height, answers open smoothly. */
.question::details-content {
  block-size: 0;
  overflow: clip;
  transition:
    block-size 0.45s var(--ease),
    content-visibility 0.45s allow-discrete;
}

.question[open]::details-content {
  block-size: auto;
}

/* Source and colophon */
.footer {
  padding-block: clamp(5rem, 3rem + 8vw, 9.5rem) 3rem;
}

.source {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: start;
  gap: 1.25rem;
  padding: clamp(2rem, 1rem + 5vw, 5rem);
  border-radius: clamp(1.25rem, 0.9rem + 1.4vw, 2rem);
  background: var(--field-sun);
  color: var(--on-field);
}

.source .lead,
.source .text-link {
  color: inherit;
}

.source .text-link {
  text-decoration: underline;
}

.source__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.75rem;
  margin-top: 1rem;
}

.colophon {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 2rem clamp(1.5rem, 0.5rem + 4vw, 5rem);
  align-items: start;
  margin-top: 3.5rem;
}

.colophon__text {
  display: grid;
  gap: 0.6rem;
  max-width: 38rem;
  font-size: 0.9375rem;
  line-height: 1.55;
}

@media (max-width: 53.75rem) {
  .split,
  .about,
  .colophon {
    grid-template-columns: minmax(0, 1fr);
  }

  .split__head,
  .about__card {
    position: static;
  }

  .about__card {
    max-width: 17rem;
  }
}

@media (max-width: 40rem) {
  .craft {
    grid-template-columns: minmax(0, 1fr);
  }

  .welcome__requirements {
    gap: 0.1rem 1.25rem;
    max-width: 19rem;
    margin-inline: auto;
  }

  .welcome__requirements li + li::before {
    content: none;
  }

  /* Wide pictures get taller so the pane keeps a usable height. */
  .welcome__picture :deep(.slot),
  #native > :deep(.slot) {
    aspect-ratio: 4 / 3 !important;
  }

  /* The table becomes one block per contact. */
  thead {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }

  tbody tr {
    display: grid;
    gap: 0.35rem;
    padding-block: 1.1rem;
    border-top: 1px solid var(--line-strong);
  }

  tbody th,
  tbody td,
  tbody td:nth-child(2) {
    width: auto;
    padding: 0;
    border: 0;
  }
}
</style>
