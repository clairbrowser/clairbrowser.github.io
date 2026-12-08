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

Privacy-minded Mac users choosing a daily browser. They should leave knowing Clair is a native Mac browser that collects nothing, and download the disk image. Proof on hand: the app icon, the source on GitHub, the changelog. The stage shows the window drawn in code.

## Confirmed with the owner (2026-12-05)

- The owner's content file is the source of truth for claims, including Split Tabs, 12 languages, and the planned-features FAQ.
- The hero stage is a slot for a real screenshot. Until `app/assets/screenshots/window.png` exists it shows a plain pane holding the app icon, never a drawn imitation of Clair's interface.
- FAQs are a separate page.
- On a phone the page collapses to an icon-only FAQs button in the header, one centred download button, a short stage, one-column feature list.

## Direction contract

THESIS: A one-screen Mac-app page coloured from Clair's own icon: a headline, a stage, eight features, a download. It refuses the long feature-tour page with alternating screenshots and the dark neon browser page.

OWN-WORLD: A pale lilac ground taken from the cabbit's fur, plum ink (#3A2142, the cabbit's eyes) for text and the primary button, an apricot highlighter behind one headline word, and the icon tile's pink, orange, violet, and sky colour field as the stage's wallpaper. The system font (system-ui) in bold tight display sizes. Squircle buttons with plum-tinted shadows, 2.5rem stage corners, authored 3px-stroke icons, a giant ghost wordmark closing the page. Follows the Mac's light or dark appearance.

STORY: The visitor reads that Clair is a native Mac browser, scans eight short features, sees the requirements, and downloads. Below the closing download, a quiet credit names Clair's sponsor, GetMac, with its own logo. The FAQs and the privacy policy say that Clair collects nothing.

FIRST VIEWPORT: Header with the 40px app icon, "Clair", FAQs, Source, and a tinted Download button. Centred two-line headline at 6rem, "Welcome to your / new home.", "home" highlighted; one line saying what Clair is; the plum Download for Mac button and a View source button; the requirements line with a Mac icon; then the top of the wallpaper stage holding Clair's window, drawn in code. Primary action: the plum button under the headline.

SIGNATURE INTERACTION AND MOTION: The headline, lede, buttons, and stage rise in once on load, then the highlighter swipes in behind "home". On hover, each feature icon acts out its feature, the download arrow drops into its tray, and away from home the logo becomes a back arrow. Opening a question turns its plus into a minus. Pages fade out and rise in when navigating. The header stays at the top and takes a backdrop once the page scrolls. On the stage, nothing moves until the visitor presses play. Then a pointer uses the window once, for about 18 seconds: it switches tabs, drags a tab onto the page to split it, switches Spaces and back, and separates the split from its pane's menu, which is where it started. The scene ends on a replay button. A press on the window pauses and plays it, and it holds still while the stage is off screen. Nothing else animates on scroll.

FORM: seed: none (pinned). The owner pinned the layout and style in the request, and named the system font and the phone layout during the build.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Confirmed with the owner (2026-12-07)

- The landing page ends with "Our sponsors": a small heading with the heart icon and GetMac's logo, below the closing download. The logo is shown unaltered in its own colours (the Guest Rule in DESIGN.md), served by the site.
- The closing rhythm is tighter than a full section: the sponsors sit 4rem (5rem from 640px up) below the closing download, and the page ends 3.5rem (5rem) below them.

## Confirmed with the owner (2026-12-08)

- This replaces the 2026-12-05 decision about the stage: the stage shows Clair's window drawn in code, at every breakpoint, in place of a screenshot slot. The window has the URL field in the sidebar, as Arc users know it.
- A Mac pointer shows Clair in use: switching tabs, switching Spaces, and making a split view. It need not copy the app's animations exactly.
- The window shows the owner's sample window: the Wikipedia articles "Cat", "Rabbit", and "Cabbit" as tabs, and Gmail, Google Calendar, and Slack as favorites.
- The window is laid out per breakpoint, and follows the page's light or dark appearance as Clair does.
- No `iframe` of the live page: loading the site must contact no third party.
- Each Space has its own favorites: AP News, Ars Technica, and The Verge in Home, and Gmail, Google Calendar, and Slack in Work. The FAQs tab is titled "Clair Browser · FAQs", as the page is.
- The scene never plays by itself, whatever the visitor's reduced-motion setting: an endless loop was nauseating to watch. It is click to play, runs once, and ends on a replay button.
- The same window serves phones; the wallpaper's corners are smaller on smaller screens.

## Unresolved

- Whether the site should credit Wikipedia and the photographers where a visitor can read it. The window shows text under CC BY-SA 4.0 and photographs under CC BY-SA 3.0 and CC BY 3.0; today the credits are only in `app/utils/demoPages.ts`.
- The window shows Gmail's, Google Calendar's, Slack's, and Wikipedia's marks as favicons, as the owner's sample window does.
- The owner should confirm the 12-languages line and reverify the network contacts against the release the page ships with.
