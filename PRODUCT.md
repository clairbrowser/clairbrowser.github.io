# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Nuxt, chosen by the owner in preference to Astro. The site is statically generated and served by GitHub Pages from `clairbrowser/clairbrowser.github.io`, at `clairbrowser.com`, so there is no server: each language lives at its own URL, and nothing can be negotiated per request.

## Users

Mac users choosing a daily browser. They want a browser built for the Mac that is free and open source, has no AI and no tracking, and organises tabs in a sidebar with Spaces, Peek, and split view.

## Product Purpose

This is the website for Clair, a web browser for macOS (source at `github.com/clairbrowser/clair`). The site has two jobs:

1. Explain what Clair is and why someone would use it.
2. Let a visitor download the current release.

The site also answers common questions on `/faqs` and carries the privacy policy on `/privacy`. Release notes and help documentation are not part of the site's job at present.

## Positioning

The site's tagline, under the headline, is "Arc's core browsing experience, powered by Chromium. Built for stability and security." (owner, 2026-12-26). Beside it, the home page makes eight claims:

- **Chromium.** Powered by Chromium, hardened for privacy.
- **Fast.** Built for macOS using Swift and AppKit.
- **Private.** Zero tracking, no signups, and no built-in AI.
- **Multilingual.** Available in 16 languages, with more coming.
- **Vertical tabs.** Keep tabs in a sidebar that hides when you need space.
- **Spaces.** Separate work and personal browsing, each with its own tabs and logins.
- **Peek.** Shift-click a link to preview it without leaving the page.
- **Split view.** View two tabs side by side in the same window.

Clair is in beta, and the header says so beside the name. The FAQs open with why Clair exists: maintaining a browser is hard, feature bloat makes it harder, and Clair stays focused on refining Arc's core browsing experience so it remains stable, secure, and maintainable (owner, 2026-12-27). The tagline's second sentence links to that answer. The FAQs then give its release: Clair 1.0 launches in early 2027, most features are already built, and the focus is now on polish and bug fixes (owner, 2026-12-28).

Under the headline, the home page shows Clair's window, drawn in code, with a pointer that switches tabs, makes a split view, and switches Spaces (owner, 2026-12-08). The window shows the owner's sample pages, the Wikipedia articles on the cat and the rabbit, with Gmail, Google Calendar, and Slack as favorites, and Clair's own site in a second Space.

Below the closing download button, the home page credits Clair's sponsor, GetMac, with its logo (owner, 2026-12-07).

The FAQs add that Clair does not collect or transfer personal information off the Mac, and the privacy policy says Clair collects no data and no personal information.

## Operating Context

- Visitors arrive to evaluate and download a Mac app. The download is a signed, notarized disk image published as a GitHub release of `clairbrowser/clair`.
- After install, Clair updates itself in the background, so the site is not where existing users get updates.

## Capabilities and Constraints

**Requirements to state at the download:** Apple Silicon only, macOS 15.6 or later.

**Languages:** English and Clair's 16 other languages (French, Spanish, German, Italian, Japanese, Korean, Dutch, Polish, Russian, Simplified Chinese, Traditional Chinese, Brazilian Portuguese, Turkish, Vietnamese, Indonesian, and Ukrainian), each at its own URL. Adding one must not mean restructuring.

**No analytics or tracking on the site:** the site itself loads no analytics and no tracking of any kind.

**Third-party resources:** resources that are not analytics or tracking, such as fonts from a CDN, are allowed.

## Brand Commitments

- The product's name is Clair, and the site's title is "Clair Browser".
- The tagline is "Arc's core browsing experience, powered by Chromium. Built for stability and security." The description in search results still opens with "Clair is an open-source browser for Mac".
- A version is written "Clair 1.0", never "v1.0", "version 1.0", or a bare "1.0".
- The mark already exists and is the owner's: Clair the cabbit, a cat with a rabbit's ears, on a colourful tile. It is generated from one geometry, so use the shipped files rather than redrawing them.
- Clair has no wordmark to follow (owner, 2026-12-05). The site sets the name in the system font.
- The Clair Browser name, app icon, and logo artwork are All Rights Reserved and are not covered by the GPLv3 that licenses the code.
- No voice or tone has been confirmed.

## Evidence on Hand

All paths are in the sibling clair repository (`../clair`).

- Logos: `resources/icon/logo.svg` and its `logo-large`, `logo-mid`, `logo-small`, and `logo-tiny` drawings, `logo-mono.svg`, `logo-mono-white.svg`; the app icon's images are in `resources/icon/AppIcon.appiconset`. The site's copies are the favicons in `public/`, and `logo-large.svg` as `app/assets/images/logo.svg`, which is drawn inline.
- Feature and behaviour record: `CHANGELOG.md`, and the capability specs in `openspec/specs/`.
- Releases: GitHub releases of `clairbrowser/clair`.
- Licence terms: `LICENSE` (GPLv3), `resources/icon/LICENSE` (artwork), `CREDITS.md`.

- The window on the stage: drawn from `native/ClairUI/` (`Metrics.swift`, `Fills.swift`, `WindowLayout.swift`), the specs in `openspec/specs/`, and captures of the running app in Light and Dark Mode (2026-12-08). Its strings are from `native/ClairUI/Localizable.xcstrings`.

Absent, and not to be fabricated: testimonials, user or download counts, benchmarks, press coverage, and any comparison data against other browsers.

## Product Principles

1. **Every claim is checkable.** The visitor is skeptical by disposition. A feature claim matches the owner's content or the changelog, and the system requirements are stated before the download.
2. **Two jobs, done well.** Explaining Clair and downloading it come first; anything else waits until the owner asks for it.
3. **The site holds itself to the product's promise.** A browser that promises no tracking has a site with no analytics and no tracking.
