# clairbrowser.com

The website for [Clair](https://github.com/clairbrowser/clair), a native web browser for macOS. It is built with [Nuxt](https://nuxt.com), generated as static files, and deployed to GitHub Pages at [clairbrowser.com](https://clairbrowser.com).

Read `PRODUCT.md` before writing copy or designing a page. It records who the site is for, which claims the site may make, and what must appear beside them.

## How the site works

- GitHub Pages serves files only. `pnpm generate` prerenders every page into `.output/public`, and there is no server at runtime.
- Pages are in `app/pages/`, and `app/app.vue` sets the document's language, title and description.
- Every string a visitor reads comes from `i18n/locales/<code>.json`, never from a template. English is the only language for now, served at `/`. To add a language, add its file and an entry under `i18n.locales` in `nuxt.config.ts`; it is then served under its own prefix, such as `/ko/`.
- The site loads no analytics and no tracking, and sets no cookies. Don't add a dependency, module or embed that contacts a third party when a visitor loads a page. Fonts are the one agreed exception, and serving them from the site itself is preferred.
- The custom domain is set in the repository's Pages settings, so there is no `CNAME` file.
- While the site is in progress, the deploy workflow builds it with `NUXT_APP_BASE_URL=/prototype/` and publishes it at `clairbrowser.com/prototype/`, with a `noindex` tag. A Cloudflare redirect rule sends every other path on the domain to the GitHub repository. The steps to launch are in `.github/workflows/deploy.yml`.

## The landing page

- The page is `app/pages/index.vue`. Its design is recorded in `DESIGN.md`.
- The version, size and download link come from `app/utils/release.ts`. Update that file when Clair ships a release, and recheck the "Coming next" list and the table of network contacts against the clair repo.
- Pictures never sit side by side, and nothing scrolls sideways. A run of pictured items goes in a `PictureTour`, which keeps one picture on screen and changes it as the visitor scrolls.
- Picture areas are `PictureSlot` components. A slot without `src` shows an empty pane that names the capture it waits for. To fill one, add the capture under `public/captures/` and pass `src` and `alt`. Never draw a stand-in for a screenshot.
- Fonts are in `app/assets/fonts/` with their licences, and the mark and wordmark in `app/assets/brand/` are copies of the files in the clair repo's `resources/icon/`. Copy them again when the icon changes; `public/favicon.svg` is the same mark.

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

`pnpm lint`, `pnpm format:check`, `pnpm typecheck` and `pnpm generate` are exactly what CI runs. Run them before pushing.

## Code style

- **Oxfmt formats everything**, including the script, template and style of `.vue` files. It is the only formatter. Settings are in `.oxfmtrc.json`.
- **ESLint lints**, with the Vue and Nuxt rules from `@nuxt/eslint`. Its stylistic rules are off in `nuxt.config.ts` so the two tools never disagree; don't turn them on.
- 2-space indent, LF line endings, final newline, no trailing whitespace, as set in `.editorconfig`.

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
