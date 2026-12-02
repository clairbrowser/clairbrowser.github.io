# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Nuxt, chosen by the owner in preference to Astro. The site is statically generated and served by GitHub Pages from `clairbrowser/clairbrowser.github.io`, at `clairbrowser.com`, so there is no server: when more languages are added, each lives at its own URL, and nothing can be negotiated per request.

## Users

Privacy-minded Mac users choosing a daily browser. They want Chromium's site and extension compatibility without Google's services built in, and they care exactly what a browser collects and what it contacts. Assume they will check a claim before trusting it.

## Product Purpose

This is the website for Clair, a web browser for macOS (source at `github.com/clairbrowser/clair`). The site has two jobs:

1. Explain what Clair is and why someone would use it.
2. Let a visitor download the current release.

Release notes and help documentation are not part of the site's job at present.

## Positioning

Four claims the owner is willing to make publicly:

- **Arc's workflow, maintained.** Spaces, profiles, pinned tabs, favorites, Peek, the command bar and the sidebar behave as they do in Arc, in a browser under active development. The site may name Arc plainly as a factual comparison.
- **A truly native interface.** The window, sidebar, settings and dialogs are AppKit/SwiftUI, not web UI in a Chromium shell.
- **Open source.** The code is GPLv3 and developed in the open on GitHub.
- **No AI, no tracking.** Clair itself collects nothing: no telemetry, no analytics, no accounts, no AI features.

The "no tracking" claim has a binding condition: wherever the site makes it, the site also lists Clair's remaining network contacts (see Capabilities and Constraints), so the claim cannot be read as "never talks to Google".

## Operating Context

- Visitors arrive to evaluate and download a Mac app. The download is a signed, notarized disk image published as a GitHub release of `clairbrowser/clair`.
- After install, Clair updates itself in the background, so the site is not where existing users get updates.
- Clair is pre-1.0. The current release is 0.2.0 (2026-11-23); 1.0.0 is reserved for the MVP.

## Capabilities and Constraints

**Requirements to state at the download:** Apple Silicon only, macOS 15.6 or later.

**Shipped in 0.2.0** (source: `CHANGELOG.md` in the clair repo): a native window with a sidebar for tabs and controls; a command bar; Spaces, each with its own profile (separate cookies, logins, history and extensions); pinned tabs; favorites; Peek; tab renaming; link rules that open links from other apps in a chosen Space; bookmarks; Chrome Web Store extensions; a native Settings window; automatic updates.

**Not available in Clair's window as of 0.2.0:** password saving, autofill, tab groups, split view, reading mode, tab search, Lens, translate, Cast. The site must not imply these.

**Network contacts to disclose beside the privacy claim** (source: clair `CHANGELOG.md` and `docs/updates.md` at 0.2.0; reverify against the current release before publishing):

- Chrome Web Store extensions install and update from Google; update checks send extension IDs and versions to `update.googleapis.com`.
- Certificate revocation lists, Certificate Transparency logs, key pins and trusted roots are fetched from `update.googleapis.com`.
- New profiles search with Google by default and show its suggestions as you type; both can be changed in settings.
- Clair checks for its own updates against an appcast hosted on GitHub.

**Languages:** English only for now. The owner wants the site able to support more languages later, so build it so that adding one does not mean restructuring; which languages come next is undecided.

**No analytics or tracking on the site:** the site itself loads no analytics and no tracking of any kind.

**Domain:** the site is served at `clairbrowser.com`. The custom domain is not yet configured in this repository.

**Third-party resources:** resources that are not analytics or tracking, such as fonts from a CDN, are allowed.

**Open decisions:**

- Which languages follow English.

## Brand Commitments

- The product's name is Clair. GitHub describes it as "Native web browser for macOS".
- The mark and wordmark already exist and are the owner's: a disc holding a letter C open to the right, with a small sun in the C's counter; the wordmark sets "Clair" beside the mark. They are generated from one geometry, so use the shipped files rather than redrawing them.
- The Clair Browser name, app icon and logo artwork are All Rights Reserved and are not covered by the GPLv3 that licenses the code.
- No voice or tone has been confirmed.
- The look the owner chose (2026-12-01), after turning down bolder directions: clean and modern, led by large pictures, in the feel of Apple's product pages without selling; a floating nav bar; serif headlines mixed with sans text; calm colours taken from Clair's mark. It must not read as a copy of The Browser Company's sites.
- The page stands on the dawn sky of the mark: the top section runs through its colours, and the rest of the page takes the last of them as its ground. The headline is "Welcome Home".
- Pictures are shown one at a time and never side by side; a run of them is revealed by scrolling down the page. Nothing scrolls sideways.
- The last section is called "Questions", not "FAQ".
- The app icon is still being explored. The site uses the mark as a file that can be swapped, and no layout depends on its geometry.

## Evidence on Hand

All paths are in the sibling clair repository (`../clair`).

- Logos and wordmarks: `resources/icon/logo.svg`, `logo-mono.svg`, `logo-mono-white.svg`, `wordmark.svg`, `wordmark-white.svg`; the app icon source is `resources/icon/AppIcon.icon`.
- Feature and behaviour record: `CHANGELOG.md`, and the capability specs in `openspec/specs/`.
- Releases: GitHub releases of `clairbrowser/clair` (`v0.2.0` is the latest).
- Licence terms: `LICENSE` (GPLv3), `resources/icon/LICENSE` (artwork), `CREDITS.md`.

- Development practice the site may cite: the OpenSpec specifications in `openspec/specs/` (30 specifications, 464 requirements and 1,231 scenarios on `main` on 2026-12-01), and the quality checks in `.github/workflows/quality.yml`, which run the runtime suite in `tests/runtime/` against the packaged app after every merge; no release ships without them passing.
- Work merged but not yet released: the fragments in `.changes/unreleased/`.

Absent, and not to be fabricated: screenshots or recordings of Clair (none are in this repository; they must be captured from the real app), testimonials, user or download counts, benchmarks, press coverage, and any comparison data against other browsers.

## Product Principles

1. **Every claim is checkable.** The visitor is skeptical by disposition. A privacy claim appears with its disclosure, and a feature claim matches something in the changelog.
2. **Say only what has shipped, and mark what hasn't.** Clair is pre-1.0. The site describes the current release and states the system requirements before the download. The one exception the owner asked for is a "Coming next" section: it lists only work already merged on the clair repo's `main` branch, and says it is not in the current release.
3. **The Arc comparison is a fact, not a pitch.** Name Arc plainly where it tells the visitor what to expect, and let Clair's own behaviour carry the rest.
4. **Two jobs, done well.** Explaining Clair and downloading it come first; anything else waits until the owner asks for it.
5. **The site holds itself to the product's promise.** A browser that promises no tracking has a site with no analytics and no tracking.
