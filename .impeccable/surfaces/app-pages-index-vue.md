---
version: 1
slug: "app-pages-index-vue"
primary_target: "app/pages/index.vue"
related_targets: ["app/pages/faqs.vue", "app/pages/privacy.vue"]
---

# Landing page, FAQs, and privacy policy

Mode: Persuade (landing page). The FAQs and privacy pages are Read surfaces in the same world.

## Scope

- `/`: explain what Clair is and let a visitor download it, then credit Clair's sponsors.
- `/faqs`: the owner's questions and answers, on its own page.
- `/privacy`: the privacy policy.

## Audience, job, action

Privacy-minded Mac users choosing a daily browser. They should leave knowing Clair is a native Mac browser that collects nothing, and download the disk image. Proof on hand: the app icon, the source on GitHub, the changelog. No screenshots exist yet.

## Confirmed with the owner (2026-12-05)

- The owner's content file is the source of truth for claims, including Split Tabs, 12 languages, and the planned-features FAQ.
- The hero stage is a slot for a real screenshot. Until `app/assets/screenshots/window.png` exists it shows a plain pane holding the app icon, never a drawn imitation of Clair's interface.
- FAQs are a separate page.
- On a phone the page collapses to an icon-only FAQs button in the header, one centred download button, a short stage, one-column feature list.

## Direction contract

THESIS: A one-screen Mac-app page coloured from Clair's own icon: a headline, a stage, eight features, a download. It refuses the long feature-tour page with alternating screenshots and the dark neon browser page.

OWN-WORLD: A pale lilac ground taken from the cabbit's fur, plum ink (#3A2142, the cabbit's eyes) for text and the primary button, an apricot highlighter behind one headline word, and the icon tile's pink, orange, violet, and sky colour field as the stage's wallpaper. The system font (system-ui) in bold tight display sizes. Squircle buttons with plum-tinted shadows, 2.5rem stage corners, authored 3px-stroke icons, a giant ghost wordmark closing the page. Follows the Mac's light or dark appearance.

STORY: The visitor reads that Clair is a native Mac browser, scans eight short features, sees the requirements, and downloads. Below the closing download, a quiet credit names Clair's sponsor, GetMac, with its own logo. The FAQs and the privacy policy say that Clair collects nothing.

FIRST VIEWPORT: Header with the 40px app icon, "Clair", FAQs, Source, and a tinted Download button. Centred two-line headline at 6rem, "Welcome to your / new home.", "home" highlighted; one line saying what Clair is; the plum Download for Mac button and a View source button; the requirements line with a Mac icon; then the top of the 2:1 wallpaper stage holding the screenshot slot: a plain frosted pane with the app icon until a real capture exists. Primary action: the plum button under the headline.

SIGNATURE INTERACTION AND MOTION: The headline, lede, buttons, and stage rise in once on load, then the highlighter swipes in behind "home". On hover, each feature icon acts out its feature, the download arrow drops into its tray, and away from home the logo becomes a back arrow. Opening a question turns its plus into a minus. Pages fade out and rise in when navigating. The header stays at the top and takes a backdrop once the page scrolls. Nothing else animates on scroll.

FORM: seed: none (pinned). The owner pinned the layout and style in the request, and named the system font and the phone layout during the build.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Confirmed with the owner (2026-12-07)

- The landing page ends with "Our sponsors": a small heading with the heart icon and GetMac's logo, below the closing download. The logo is shown unaltered in its own colours (the Guest Rule in DESIGN.md), served by the site.
- The closing rhythm is tighter than a full section: the sponsors sit 4rem (5rem from 640px up) below the closing download, and the page ends 3.5rem (5rem) below them.

## Unresolved

- A real screenshot of Clair's window for the stage.
- The owner should confirm the 12-languages line and reverify the network contacts against the release the page ships with.
