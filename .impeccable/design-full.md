---
name: Clair
description: The website for Clair, a native web browser for macOS.
colors:
  ink: "oklch(0.27 0.065 322)"
  ink-soft: "oklch(0.43 0.055 322)"
  ink-faint: "oklch(0.5 0.05 322)"
  ground: "oklch(0.962 0.022 315)"
  raised: "oklch(0.992 0.006 315)"
  mark: "oklch(0.86 0.125 78)"
  focus: "oklch(0.64 0.24 352)"
  ink-dark: "oklch(0.948 0.02 315)"
  ink-soft-dark: "oklch(0.82 0.032 315)"
  ink-faint-dark: "oklch(0.72 0.04 315)"
  ground-dark: "oklch(0.175 0.028 318)"
  raised-dark: "oklch(0.235 0.032 318)"
  mark-dark: "oklch(0.52 0.135 52)"
  focus-dark: "oklch(0.78 0.16 352)"
  wallpaper-rose: "#ff4a8d"
  wallpaper-violet: "#7b52f2"
typography:
  display:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.25rem, 11.2vw, 6rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.333
  lede:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.333
  body:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
  body-compact:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.375
  label:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.556
  link:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  caption:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.429
  badge:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.333
    letterSpacing: "0.025em"
rounded:
  md: "0.375rem"
  lg: "0.5rem"
  xl: "0.75rem"
  2xl: "1rem"
  4xl: "2rem"
  5xl: "2.5rem"
spacing:
  gutter: "1.5rem"
  gutter-sm: "2rem"
  control-height: "3.75rem"
  control-gap: "0.75rem"
  section: "5rem"
  section-sm: "6rem"
  read-column: "48rem"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    typography: "{typography.label}"
    rounded: "{rounded.2xl}"
    height: "{spacing.control-height}"
    padding: "0 1.5rem 0 1.25rem"
  button-tinted:
    backgroundColor: "oklch(0.27 0.065 322 / 0.06)"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.2xl}"
    height: "{spacing.control-height}"
    padding: "0 1.5rem 0 1.25rem"
  button-tinted-hover:
    backgroundColor: "oklch(0.27 0.065 322 / 0.1)"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.2xl}"
    height: "{spacing.control-height}"
    padding: "0 1.25rem"
  nav-link-hover:
    backgroundColor: "oklch(0.27 0.065 322 / 0.06)"
  header-scrolled:
    backgroundColor: "oklch(0.962 0.022 315 / 0.8)"
  beta-badge:
    backgroundColor: "oklch(0.27 0.065 322 / 0.06)"
    textColor: "{colors.ink-soft}"
    typography: "{typography.badge}"
    rounded: "{rounded.md}"
    padding: "0.125rem 0.375rem"
  license-badge:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    typography: "{typography.caption}"
    rounded: "{rounded.lg}"
    padding: "0.25rem 0.5rem"
  small-heading:
    textColor: "{colors.ink-faint}"
    typography: "{typography.caption}"
  language-link:
    textColor: "{colors.ink-soft}"
    typography: "{typography.link}"
    rounded: "{rounded.xl}"
    padding: "0.375rem 0.75rem"
  language-link-current:
    backgroundColor: "oklch(0.27 0.065 322 / 0.06)"
    textColor: "{colors.ink}"
  sponsor-logo:
    height: "2.5rem"
    rounded: "{rounded.lg}"
  stage:
    backgroundColor: "{colors.wallpaper-violet}"
    rounded: "{rounded.5xl}"
  stage-window:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.2xl}"
---

# Design System: Clair

## Overview

**Creative North Star: "The Icon Tile"**

The site is Clair's app icon opened up into a page. The cabbit's lilac fur is the ground, the plum of its eyes is the ink, the tile's apricot is a highlighter behind one word of the headline, and the tile's whole colour field is stretched across the stage as a wallpaper. Nothing on the site is coloured from anywhere else, except a sponsor's own logo.

The mood is warm, playful, and sure. The page says what Clair is in one bold line and shows it without hedging. Then it plays: each feature icon acts out its feature under the pointer, the highlighter swipes in behind "home", the download arrow drops into its tray, and the name closes every page as a giant wordmark fading into the ground. The play is in motion and in drawing, never in extra colour, extra shapes, or extra copy.

The landing page is one centred column: headline, stage, eight features, a download, the sponsors. The FAQs and the privacy policy are single left-aligned reading columns in the same ground, ink, and type. Every page follows the Mac's light or dark appearance through one set of tokens.

**Key Characteristics:**

- One ground, one ink at three strengths, one highlighter, one wallpaper.
- The system font only: 700 for anything that is not running copy, 600 for links, 400 or 500 for copy.
- Big, soft, lively controls: 3.75rem tall, 1rem corners, an icon before the label, and motion that acts out what they do.
- Flat surfaces told apart by ink tints. Two things cast a shadow: the solid download button and the stage's window.
- Motion on load, on hover, and between pages. Scrolling moves nothing; it only gives the header its backdrop.
- Light and dark are the same design with the tokens swapped.

## Colors

A pale lilac page with plum text, both taken from the app icon. The values are OKLCH custom properties in `app/assets/css/main.css`, which the frontmatter mirrors.

### Primary

- **Plum Ink** (`ink`): all primary text, the solid download button, the licence badge, and every icon. In dark appearance it becomes a near-white lilac (`ink-dark`), and the solid button inverts with it.

### Secondary

- **Apricot Highlighter** (`mark`): the bar behind one word of the landing headline, and the text selection colour. In dark appearance it is a deeper burnt orange (`mark-dark`), so light text stays legible on it.

### Tertiary

- **Icon Wallpaper** (`wallpaper-rose` to `wallpaper-violet`, under seven soft blobs): the icon tile's colour field, used only as the stage's background. The blob positions and colours are copied from `BASE` and `BLOBS` in the clair repository's `resources/icon/make_icon.py` and live in the `wallpaper` utility. It is the same in light and dark.
- **Focus Pink** (`focus`): the keyboard focus outline, and nothing else.

### Neutral

- **Lilac Ground** (`ground`): the page background, and the text colour on plum fills. Over a blur it is the site's one frosted material: at 80% behind the header once the page scrolls, and at 75% in the stage's empty pane.
- **Raised Lilac** (`raised`): defined for a surface lifted above the ground. No shipped page uses it yet.
- **Soft Ink** (`ink-soft`): ledes, feature descriptions, body copy on the reading pages, the beta badge, and the language links that are not current.
- **Faint Ink** (`ink-faint`): small headings (Language, Our sponsors) and their icons, the requirements line and its Mac icon, the "updated" line and its document icon, list markers, and the FAQ marker while its item is closed. It is used at full strength: 5.5:1 on the ground in light appearance, 7.6:1 in dark.
- **Ink tints**: the ink at 6% fills quiet buttons and badges, at 8% draws the 2px rules, and at 10% is the hover fill. The closing wordmark is the ink at 9%.

### Named Rules

**The Icon Rule.** A colour belongs on the site only if it is in the app icon. New surfaces use the existing tokens and take no hue from anywhere else.

**The One Word Rule.** The highlighter marks one word in the landing headline. It is not a button colour, a background, or a second accent.

**The Wallpaper Rule.** The icon's colour field appears in one place, the stage. It is the site's only colour gradient of its own.

**The Guest Rule.** A sponsor's logo is the sponsor's, shown as they supply it: unaltered, in their colours and gradients, in the version they make for a light ground and the one for a dark ground. It is the one exception to the Icon and Wallpaper Rules. Never tint, recolour, or redraw it; if a single-colour version is wanted, ask the sponsor for one.

## Typography

**Display Font:** the system font (`system-ui`, with `-apple-system` and `sans-serif`)
**Body Font:** the same

**Character:** San Francisco on a Mac, set bold and tight. The owner chose the system font, and Clair has no wordmark, so the name is set in it too. No font files are loaded.

### Hierarchy

- **Display** (700, `clamp(2.25rem, 11.2vw, 6rem)`, line-height 1, tracking -0.035em): the landing headline. Below 640px the line-height is 1.05 and the tracking -0.025em. The FAQs and privacy titles use the same weight and tracking at 6rem from 640px up.
- **Headline** (700, 1.875rem, tracking -0.025em): feature titles, and the privacy policy's lead sentence (2.25rem from 640px up, line-height 1.25).
- **Title** (700, 1.5rem): FAQ questions, the closing question on the FAQs, the privacy policy's section heading, and the name in the header.
- **Lede** (500, 1.5rem; 1.25rem below 640px; Soft Ink): the one line under the landing headline.
- **Body** (400, 1.25rem, line-height 1.5, Soft Ink): running copy on the reading pages, held to 42rem (44.5rem for FAQ answers).
- **Body compact** (500, 1.125rem, line-height 1.375, Soft Ink): feature descriptions, held to 16rem so each wraps to two or three lines.
- **Label** (700, 1.125rem): buttons and header links.
- **Link** (600, at the size of the text around it): text links in running copy, and the language links in the footer (1rem).
- **Caption** (700, 0.875rem): small headings and the requirements line in Faint Ink; the licence badge with 0.025em tracking.
- **Badge** (700, 0.75rem, tracking 0.025em, Soft Ink): the beta badge beside the name.

### Named Rules

**The Weight Rule.** Headings, labels, captions, and badges are 700; links are 600; running copy is 400 on the reading pages and 500 on the landing page. No other weights.

**The Wrap Rule.** Headings wrap balanced and paragraphs wrap pretty, set once in the base layer. A word too long for the line, such as German "Datenschutzrichtlinie" at display size, breaks rather than pushing the page sideways. Korean breaks between words only.

## Layout

Each page is a column at least the height of the viewport: header, main, footer. The header stays at the top of the window as the page scrolls. Gutters are 1.5rem, and 2rem from 640px up; the landing page widens them to 9rem from 1280px up.

The landing page is centred and narrows as it goes down: the header runs up to 112rem, the stage up to 80rem, the features up to 72rem, and the headline block up to 64rem. The stage is 2:1 from 640px up and 5:3 below. The features are a grid of four columns from 1024px, two from 640px, and one below, with 2rem between columns and 4rem between rows (3rem below 640px).

The landing page's rhythm tightens as it closes. The features and the closing download sit a full section apart (5rem, or 6rem from 640px up). The sponsors follow the closing download at 4rem (5rem from 640px up), and the page ends 3.5rem below them (5rem from 640px up) before the footer. Under each download button the requirements line sits 1.5rem below.

The reading pages are one left-aligned column of 48rem, with the title 5rem below the header from 640px up and 2rem below. They end 5rem above the footer (7rem from 640px up).

Below 640px the header keeps the icon, the name, the beta badge, and an icon-only FAQs button with a tinted fill. The header's download appears from 768px, and the FAQs label from 1024px. The "View source" button is hidden below 640px, leaving one centred download under the headline with the requirements line beneath it.

The footer is centred on every page: the Language heading, the languages as a wrapping row of links, and 2.5rem below them the ghost wordmark.

## Elevation & Depth

The system is flat. Surfaces are told apart by the ink tints, not by shadows or borders. Two things are lifted, both with plum-tinted shadows.

One thing floats without a shadow: the header. Once the page has scrolled more than 8px it takes the ground at 80% over a 24px blur and a 1px hairline along its lower edge (black at 6%, or white at 8% in dark appearance), arriving over 300ms. At the top of the page it has neither.

### Shadow Vocabulary

- **Solid button** (`box-shadow: 0 20px 25px -5px, 0 8px 10px -6px`, in the ink at 25%): under the solid download button. On hover the button rises 2px and the shadow grows to `0 25px 50px -12px` in the ink at 30%. In dark appearance the shadow is black at 40%, and 50% on hover.
- **Stage window** (`box-shadow: 0 2rem 4rem -1rem rgb(38 10 58 / 0.55)`): under the window on the wallpaper.

### Named Rules

**The Two Shadows Rule.** Only the solid download button and the stage's window cast a shadow. Tinted buttons, badges, the header, the sponsors, and reading-page content stay flat.

## Shapes

Rounded rectangles throughout, with the radius following the size of the thing: the beta badge is barely rounded (0.375rem), the licence badge and the sponsor link's focus area a little more (0.5rem), language links and an FAQ question's focus area more again (0.75rem), buttons and header links more (1rem), and the stage most of all (2.5rem, or 2rem below 640px). The window on the stage has 1rem corners, or 0.5rem below 640px.

There are no outlines on controls. The only lines are the 2px rules in the ink at 8% between FAQ items and the 1px hairline under the scrolled header.

Icons are drawn for the site with round caps and joins, one stroke weight per set: feature icons on a 48px grid with a 3.5px stroke, interface icons on a 24px grid with a 2.25px stroke. One part of an icon may be filled to mark the current item, as in the vertical tabs and Spaces icons. Detail inside a shape may drop to 1.75px, as in the FAQs and Mac icons. The interface set (`UiIcon`) holds FAQs, code, home, Mac, document, lock, globe, and heart; the download arrow and the FAQ marker are drawn in their own components. The Chromium mark is the one borrowed shape among the feature icons, and the Mac icon is drawn after the Finder's face.

The app icon and logo are the owner's artwork. The site's one logo is `app/assets/images/logo.svg`, the icon's fully detailed drawing, which `ClairLogo` draws inline so it stays sharp at any resolution. Use it, and never redraw it.

## Components

Big, soft, and lively: controls are large and rounded, sit flat or tinted at rest, and answer the pointer by lifting, pressing, or acting out what they do.

### Buttons

- **Shape:** 3.75rem tall, 1rem corners, 1.25rem padding before the icon and 1.5rem after the label, 0.75rem between icon and label, 1.5rem icons.
- **Solid:** Plum Ink fill, Lilac Ground text, and the solid-button shadow. It is the page's primary action, the download, under the headline and again near the end of the landing page.
- **Tinted:** the ink at 6% with Plum Ink text and no shadow, 10% on hover. Used for the header's download and for "View source", which also carries the licence badge.
- **Hover / Focus:** transitions run for 300ms on the ease-out-expo curve (`cubic-bezier(0.16, 1, 0.3, 1)`). The solid button rises 2px, and the download arrow drops 2px into its tray. Every button scales to 0.98 while pressed. Focus is a 3px Focus Pink outline, 3px off the edge, on every focusable element.

### Chips

- **Licence badge:** Plum Ink fill, Lilac Ground text, Caption type, 0.5rem corners, inside the "View source" button.
- **Beta badge:** the ink at 6% with Soft Ink text in Badge type, 0.375rem corners, set like a superscript beside the name in the header. It links to the FAQs, which open with when Clair 1.0 launches, and fills to 10% on hover.

### Navigation

- **Header:** the 40px app icon, the name, and the beta badge on the left; the language offer, FAQs, and the tinted download on the right. Header links are the height and shape of buttons, with no fill until hover (the ink at 6%).
- **Home icon:** hovering or focusing the app icon and name swaps the icon for the home icon. Over 300ms on the ease-out-expo curve the app icon slides out to the left, narrowing and fading, while the home icon comes in from the right, growing as its blur clears.
- **Language offer:** when the visitor's chosen language is not the page's, the header offers it with the globe icon and "Switch to …" in that language, fading in over 500ms as its blur clears. Below 1024px it shows the language's name, and below 360px the globe alone.
- **Footer languages:** each of the 13 languages as a link named in its own language, in Link type, 0.75rem corners. The current one has the ink at 6% and Plum Ink; the others are Soft Ink and take the tint and Plum Ink on hover.
- **Text link:** inside running copy, weight 600 with a 0.1em underline in the ink at 30%, offset 0.2em. The underline turns full ink on hover.
- **Links that leave the site:** links to GitHub, Wikipedia, and sponsors open in a new tab. Links between the site's pages, email links, and the download button stay in the same tab. An outgoing link carries no extra icon or styling.

### Small heading

A heading for a short group at the foot of a page: a 1.25rem interface icon and the heading in Caption type, both Faint Ink, 0.5rem apart and centred. The Language heading carries the globe; "Our sponsors" carries the heart. It is the group's real heading (an `h2`), never a label above another heading.

### Sponsors

"Our sponsors" in a small heading, and 0.5rem below it each sponsor's logo as a link to the sponsor's site. A logo is 2.5rem tall (3rem from 640px up), at its own width, shown at 80% opacity and at full opacity on hover over 300ms on the ease-out-expo curve. Each logo is a copy of the sponsor's own file in `app/assets/images/sponsors/`, served by the site so that loading a page never contacts a sponsor, and swapped by a `<picture>` source for the dark appearance so the browser fetches only the one it shows. Its alt text is the sponsor's name. See the Guest Rule.

### Stage

The wallpaper in a 2:1 box with 2.5rem corners. A window sits on it, 84% wide, starting 11% from the top and running off the bottom edge. The window holds a real screenshot of Clair when `app/assets/screenshots/window.*` exists. Until then it is a frosted pane (the ground at 75% over a blur) holding only the app icon.

### Requirements line

Under each download button, 1.5rem below it: the Mac icon at 1.25rem and the requirements in Caption type, both full Faint Ink, 0.5rem apart and centred.

### Feature item

A feature icon (3.5rem, or 4rem from 640px up) above a Headline title and a Body compact description, centred. Hovering anywhere on the item makes the icon act out its feature: the Chromium mark turns a third of the way round, the bolt strikes, the line through the eye draws again, the globe's meridian flips over, the current tab moves down a place, the current Space moves across, the peeked page comes forward, and the split pages part. Moving parts turn and scale about their own centres over 500ms on the ease-out-expo curve; strokes draw over 600ms. Nothing else in the item moves.

### FAQ item

A native `details` element, one open at a time. Without JavaScript the items share one name, so the browser closes the other; with it, the item's script closes the other itself so the closing one can animate. The question is Title type beside a 1.5rem marker in Faint Ink: two strokes on the interface grid and weight that make a plus. Hovering a question moves nothing. When the item opens, the horizontal stroke turns 180 degrees and the vertical one shrinks to nothing as it turns 80 degrees, both about the centre over 300ms, so the plus becomes a minus, and the marker darkens to Plum Ink. Closing reverses them. The answer is Body type, indented 2.5rem to align with the question. Items are separated by 2px rules.

The answer's height eases open and shut over 300ms on the standard curve (`cubic-bezier(0.4, 0, 0.2, 1)`). Opening, the answer fades in over 300ms after a 150ms delay; closing, it fades out over 200ms. An item clicked again while it is closing turns back from where it is.

### Highlighter

A bar of the `mark` colour behind one word, covering the lower half of the line (46% to 97% of its height) and reaching 0.07em past the word on each side. On load it swipes in from the left over 700ms, after a 550ms delay. The word itself is never hidden.

### Ghost wordmark

The name, closing every page: weight 700 at `clamp(9rem, 36vw, 34rem)`, in the ink at 9%, cut off at 0.6em and fading to nothing toward the bottom. It is decorative and hidden from assistive technology.

### Load motion

On the landing page the headline, lede, buttons, and stage rise in once, 120ms apart: 0.75rem of travel, a 6px blur clearing, and a fade, over 800ms on the ease-out-expo curve.

### Page transition

Moving between pages, the old page leaves before the new one enters. It fades out 0.5rem upward under a 6px blur, and the next rises in from 0.75rem below as its blur clears, each over 300ms on the ease-out-expo curve. The header and footer stay in place.

### Reduced motion

When the visitor prefers reduced motion, the load animations and the feature icons' hover motion do not run, the FAQ answers open and close at once, and one global rule cuts every other animation and transition to nothing. States still change; they just do not travel.

## Do's and Don'ts

### Do:

- **Do** take every colour from the tokens in `app/assets/css/main.css`, so that light and dark stay in step.
- **Do** use weight 700 for headings, labels, captions, and badges, 600 for links, and Soft Ink for running copy.
- **Do** use Faint Ink at full strength; it is the lightest text the ground allows at 4.5:1.
- **Do** keep one solid button per view, and make every other control tinted or unfilled.
- **Do** tell surfaces apart with the ink tints (6% at rest, 10% on hover), and draw rules in the ink at 8%.
- **Do** draw new icons in the existing sets: round caps and joins, 3.5px on a 48px grid or 2.25px on a 24px grid.
- **Do** head a short group at the foot of a page with a small heading: an interface icon and Caption type in Faint Ink.
- **Do** make hover motion act out what the thing does, on the ease-out-expo curve, within 300ms to 600ms.
- **Do** keep every animation under the reduced-motion check or the global reduced-motion rule, as the shipped ones are.
- **Do** keep reading copy within 42rem.

### Don't:

- **Don't** add a hue that is not in the app icon. A sponsor's own logo is the one exception.
- **Don't** tint, recolour, or redraw a sponsor's logo, or load it from the sponsor's site.
- **Don't** use the highlighter on more than one word of a page, or as a fill for a control.
- **Don't** use the wallpaper, or any other colour gradient of the site's own, outside the stage.
- **Don't** add shadows beyond the solid button and the stage's window.
- **Don't** outline controls or put content in bordered cards. The 2px rules between FAQ items and the hairline under the scrolled header are the only lines.
- **Don't** show a drawn imitation of Clair's interface. The stage holds a real screenshot or the app icon.
- **Don't** redraw or recolour the app icon or logo.
- **Don't** put a small label above a heading. A small heading is the group's heading, or it isn't there.
- **Don't** set text in Faint Ink at reduced opacity; below full strength it fails contrast.
- **Don't** load a web font. The system font is the owner's choice.
- **Don't** animate content on scroll. The header taking its backdrop is the only thing scrolling changes.
