# clairbrowser.com

The website for [Clair](https://github.com/clairbrowser/clair), a native web browser for macOS. It is built with [Nuxt](https://nuxt.com), generated as static files, and deployed to GitHub Pages at [clairbrowser.com](https://clairbrowser.com).

Read `PRODUCT.md` before writing copy or designing a page. It records who the site is for, which claims the site may make, and what must appear beside them.

## How the site works

- GitHub Pages serves files only. `pnpm generate` prerenders every page into `.output/public`, and there is no server at runtime.
- Pages are in `app/pages/`, and `app/app.vue` sets the document's language, title, and description.
- Every string a visitor reads comes from `i18n/locales/<code>.json`, never from a template. Each of Clair's 13 languages, English included, is served under its own prefix, such as `/en/`, `/ko/`, or `/zh-hans/`. They are the languages listed in `docs/native-window.md` in the clair repository. A link always opens in its own language; when the visitor prefers another, the header offers it ("Switch to …", worded in theirs). `/`, and the old unprefixed `/faqs` and `/privacy`, are small pages that `modules/language-entry.ts` writes, which send a visitor to the language they picked last, or else their browser's, or else English. To add a language, add its file and an entry under `i18n.locales` in `nuxt.config.ts`, and check that `matchLanguage` in `app/utils/language.ts` sends that language's browser tags to it: a language with regions or scripts of its own, such as `pt-PT` beside `pt-BR`, needs a rule there. The language list in the footer then links to it, and `pnpm generate` finds its pages through that list. A string added to `en.json` must be added to every other file too.
- "Clair", "Clair Browser", "Spaces", and "Peek" stay in English in every language: they are names. Clair's own interface ships in the same 12 languages besides English, translated in Crowdin, and the site follows its wording: name a menu item, a setting, a key, or a feature exactly as `native/ClairUI/Localizable.xcstrings` in the clair repository does, and match the site again when a translation there changes.
- The site loads no analytics and no tracking. Its one cookie is `locale`, first-party, set only when a visitor clicks a language, to remember it (`app/composables/useLanguagePreference.ts`). Don't add a dependency, module, or embed that contacts a third party when a visitor loads a page. Fonts are the one agreed exception, and serving them from the site itself is preferred.
- The sponsor logos in `app/assets/images/sponsors/` are copies of the sponsors' own files, served by the site so that loading a page never contacts a sponsor. Copy them again when a sponsor changes its logo.
- A page's description in search results is its `description` in the locale files: `site.description` for the home page, and `faqs.description` and `privacy.description` for the others. Keep each one under about 160 characters (about 80 in Chinese, Japanese, and Korean), because Google cuts off a longer one. Google may quote the page's text instead, so text that doesn't describe Clair, such as the demo window's articles and the footer's language list, sits in a `div` with `data-nosnippet`. `modules/language-entry.ts` writes `sitemap.xml`, which finds a new page or language by itself.
- The custom domain is set in the repository's Pages settings, so there is no `CNAME` file.
- Styling is Tailwind, through its Vite plugin. The palette, the type, and the few custom utilities are in `app/assets/css/main.css`; a page or component uses Tailwind classes and has no `<style>` block.
- Every link to Clair's repository is in `app/utils/clair.ts`. The site names no version: the download button asks GitHub for the latest release when it is clicked, and never before, so a new release needs no change here.
- The window on the home page's stage is drawn in code, in `app/components/demo/`, and a pointer uses it: it switches tabs, drags a tab onto the page to make a split view, switches Spaces, and separates the split, which leaves the window as it started. Nothing plays by itself: the button over the window, or a press on the window, plays the scene once, and when it ends the button offers to play it again. It is Clair with the toolbar hidden, so the URL field is in the sidebar. Its measurements and fills are Clair's own, from `Metrics.swift`, `Fills.swift`, and `WindowLayout.swift` in the clair repository, and its colours are the app's and macOS's, not the site's palette. Match it again when the app's window changes. It is laid out at one size for each breakpoint and scaled to fit, follows the page's light or dark appearance, and stops while it is off screen or paused.
- The window's interface strings are `home.demo` in the locale files, worded as `Localizable.xcstrings` words them. "Work", the second Space's name, is the one a user would type. The pages in the window are two Wikipedia articles and this site's own home page and FAQs. The articles are in `app/utils/demoPages.ts`, in English in every language: they are a web page's content, as the address in the URL field is, and not the site's copy.
- The favicons and photographs in `app/assets/images/demo/` are copies of other people's files, served by the site so that loading a page contacts no one. `demoPages.ts` lists where each photograph comes from and its licence. Never show a live page in the window with an `iframe`.
- The site's one logo is `app/assets/images/logo.svg`, a copy of `resources/icon/logo-large.svg` in the clair repository. `ClairLogo` draws it inline, in the header, so it stays sharp on a Retina display. `public/favicon.svg` is a copy of `logo-small.svg` there, and `public/favicon.png` is that drawing rendered with `rsvg-convert --width 64 --height 64 --output public/favicon.png public/favicon.svg`, not an image from `AppIcon.appiconset`, whose margin and shadow make a favicon look small. `public/icon-512.png`, the image in link previews, is a copy of `AppIcon.appiconset/icon_512x512.png`. Copy and render them again when the icon changes.

## Commands

The package manager is pnpm, pinned in `package.json`. The Node version is pinned in `.node-version`.

| Command             | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `pnpm install`      | Install dependencies                                |
| `pnpm dev`          | Start the dev server on `http://localhost:3000`     |
| `pnpm generate`     | Build the static site into `.output/public`         |
| `pnpm preview`      | Serve the generated site on `http://localhost:3000` |
| `pnpm lint`         | Lint with ESLint (read-only)                        |
| `pnpm lint:fix`     | Lint and apply fixes                                |
| `pnpm format`       | Format with Oxfmt, writing changes                  |
| `pnpm format:check` | Verify formatting with Oxfmt (read-only)            |
| `pnpm typecheck`    | Type check with `vue-tsc`                           |

CI runs `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, and `pnpm generate`. Run them before pushing. It also runs [actionlint](https://github.com/rhysd/actionlint) on the workflows, so run `actionlint` too after changing a file in `.github/workflows/` (`brew install actionlint shellcheck`).

## Code style

- **Oxfmt formats everything**, including the script, template, and style of `.vue` files. It is the only formatter. Settings are in `.oxfmtrc.json`.
- **ESLint lints**, with the Vue and Nuxt rules from `@nuxt/eslint`. Its stylistic rules are off in `nuxt.config.ts` so the two tools never disagree; don't turn them on.
- 2-space indent, LF line endings, final newline, no trailing whitespace, as set in `.editorconfig`.
- **Use the Oxford comma** in English text: "red, green, and blue", never "red, green and blue". This covers the copy in `en.json`, comments, documentation, commit messages, and pull request titles. Other languages follow their own punctuation.

## Writing style

- **Use present tense by default.** Describe behavior, sequences, and cause-and-effect in present simple—avoid `will`.
  - Do: "If `noWait` is true, playback stops and control returns to the caller."
  - Don't: "If `noWait` is true, playback will stop and control will return to the caller."
- **Reserve future tense for unreleased items.** Use `will` only when referring to a product, feature, or release that is not yet available (e.g., "Clair 1.0 will launch in January 2027").
- **Prevent tense drift.** Keep sequences of steps or events consistently in present tense instead of shifting to future tense mid-sentence.
- **Prefer active voice.** Make the actor the subject; avoid passive constructions unless the actor is unknown or irrelevant.
  - Do: "The app validates the config before starting."
  - Don't: "The config is validated by the app before starting."
- **Write a version as "Clair 1.0"**, never "v1.0", "version 1.0", or a bare "1.0".

## Dependencies

- TypeScript is held at 6.0, because `vue-tsc` and `typescript-eslint` don't support 6.1 or 7 yet. Dependabot is told to skip newer versions. Raise it only once `pnpm peers check` passes.
- pnpm refuses to install a dependency whose build script hasn't been approved. Approved ones are listed under `allowBuilds` in `pnpm-workspace.yaml`. Approve a new one with `pnpm approve-builds <name>` only after checking what its script does.

## Commits and pull requests

Commit messages and pull request titles follow [Conventional Commits](https://www.conventionalcommits.org): `type(scope): summary`, with the scope left out when a change has no single area.

- `feat(home): add the download button`
- `fix(i18n): correct the canonical URL`
- `docs: describe how to add a language`
- `ci: build pull requests`
- `chore(deps): bump nuxt`

Write the summary in the imperative, in lower case, with no full stop. A pull request's title is written the same way as a commit message, because it becomes the commit message when the pull request is squashed.
