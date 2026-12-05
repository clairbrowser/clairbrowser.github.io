# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Nuxt, chosen by the owner in preference to Astro. The site is statically generated and served by GitHub Pages from `clairbrowser/clairbrowser.github.io`, at `clairbrowser.com`, so there is no server: when more languages are added, each lives at its own URL, and nothing can be negotiated per request.

## Users

Mac users choosing a daily browser. They want a browser built for the Mac that is free and open source, has no AI and no tracking, and organises tabs in a sidebar with Spaces, Peek and split tabs.

## Product Purpose

This is the website for Clair, a web browser for macOS (source at `github.com/clairbrowser/clair`). The site has two jobs:

1. Explain what Clair is and why someone would use it.
2. Let a visitor download the current release.

The site also answers common questions on `/faqs` and carries the privacy policy on `/privacy`. Release notes and help documentation are not part of the site's job at present.

## Positioning

The site's one-line description is "Clair is a free and open source web browser for Mac." Beside it, the home page makes eight claims:

- **Native.** Built for macOS using Swift and AppKit.
- **Fast.** Launches quickly and stays out of your way.
- **Private.** No AI and no tracking.
- **Multilingual.** Available in 12 languages, with more coming.
- **Vertical tabs.** Tabs sit in a sidebar that hides when you want the whole page.
- **Spaces.** Keep work, personal, and projects apart, each with its own tabs and logins.
- **Peek.** Shift-click a link to preview it over the page you're on.
- **Split tabs.** Put two tabs side by side in one window.

The FAQs add that Clair does not collect or transfer personal information off the Mac, and the privacy policy says Clair collects no data and no personal information.

## Operating Context

- Visitors arrive to evaluate and download a Mac app. The download is a signed, notarized disk image published as a GitHub release of `clairbrowser/clair`.
- After install, Clair updates itself in the background, so the site is not where existing users get updates.

## Capabilities and Constraints

**Requirements to state at the download:** Apple Silicon only, macOS 15.6 or later.

**Languages:** English only for now. The owner wants the site able to support more languages later, so build it so that adding one does not mean restructuring; which languages come next is undecided.

**No analytics or tracking on the site:** the site itself loads no analytics and no tracking of any kind.

**Third-party resources:** resources that are not analytics or tracking, such as fonts from a CDN, are allowed.

**Open decisions:**

- Which languages follow English.

## Brand Commitments

- The product's name is Clair, and the site's title is "Clair Browser".
- The description is "Clair is a free and open source web browser for Mac."
- The mark already exists and is the owner's: Clair the cabbit, a cat with a rabbit's ears, on a colourful tile. It is generated from one geometry, so use the shipped files rather than redrawing them.
- Clair has no wordmark to follow (owner, 2026-12-05). The site sets the name in the system font.
- The Clair Browser name, app icon and logo artwork are All Rights Reserved and are not covered by the GPLv3 that licenses the code.
- No voice or tone has been confirmed.

## Evidence on Hand

All paths are in the sibling clair repository (`../clair`).

- Logos: `resources/icon/logo.svg` and its `logo-large`, `logo-mid`, `logo-small` and `logo-tiny` drawings, `logo-mono.svg`, `logo-mono-white.svg`; the app icon's images are in `resources/icon/AppIcon.appiconset`. The site's copies are the favicons in `public/`, and `logo-large.svg` as `app/assets/images/logo.svg`, which is drawn inline.
- Feature and behaviour record: `CHANGELOG.md`, and the capability specs in `openspec/specs/`.
- Releases: GitHub releases of `clairbrowser/clair`.
- Licence terms: `LICENSE` (GPLv3), `resources/icon/LICENSE` (artwork), `CREDITS.md`.

Absent, and not to be fabricated: screenshots or recordings of Clair (none are in this repository; they must be captured from the real app), testimonials, user or download counts, benchmarks, press coverage, and any comparison data against other browsers.

## Product Principles

1. **Every claim is checkable.** The visitor is skeptical by disposition. A feature claim matches the owner's content or the changelog, and the system requirements are stated before the download.
2. **Two jobs, done well.** Explaining Clair and downloading it come first; anything else waits until the owner asks for it.
3. **The site holds itself to the product's promise.** A browser that promises no tracking has a site with no analytics and no tracking.
