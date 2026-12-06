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
  caption:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.429
rounded:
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
  license-badge:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    typography: "{typography.caption}"
    rounded: "{rounded.lg}"
    padding: "0.25rem 0.5rem"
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

Every colour on the site comes from Clair's app icon. The cabbit's lilac fur is the ground, the plum of its eyes is the ink, the tile's orange is a highlighter behind one headline word, and the tile's colour field is stretched across the stage as a wallpaper. Nothing else is coloured. The layout is a one-screen Mac-app page, as the owner asked: a centred headline, a stage, eight short features, a download.

The type is the system font in bold, tight display sizes. Controls are large rounded rectangles filled with plum or with a faint plum tint, and there are no outlines, cards, or panels. The pages follow the Mac's light or dark appearance through one set of tokens.

The landing page is centred. The FAQs and the privacy policy are single left-aligned reading columns in the same ground, ink, and type.

**Key Characteristics:**

- One ground, one ink at three strengths, one highlighter, one wallpaper.
- System font only, weight 700 for everything that is not running copy.
- Controls are 3.75rem tall with 1rem corners; the stage has 2.5rem corners.
- Two shadows in the whole system: under the solid download button and under the stage's window.
- Motion happens on load, on hover, and between pages. Scrolling moves nothing; it only gives the header its backdrop.
- Light and dark are the same design with the tokens swapped.

## Colors

A pale lilac page with plum text, taken from the app icon. The values are defined in OKLCH as custom properties in `app/assets/css/main.css`; the frontmatter carries the same values.

### Primary

- **Plum Ink** (`ink`): all primary text, the solid download button, the licence badge, and every icon. In dark appearance it becomes a near-white lilac (`ink-dark`), and the solid button inverts with it.

### Secondary

- **Apricot Highlighter** (`mark`): the bar behind one word of the landing headline, and the text selection colour. In dark appearance it is a deeper burnt orange (`mark-dark`) so that light text stays legible on it.

### Tertiary

- **Icon Wallpaper** (`wallpaper-rose` to `wallpaper-violet`, plus seven soft blobs): the colour field of the icon tile, used only as the stage's background. The blob positions and colours are copied from `BASE` and `BLOBS` in the clair repository's icon script, `make_icon.py`, and live in the `wallpaper` utility. It is the same in light and dark.
- **Focus Pink** (`focus`): the keyboard focus outline, and nothing else.

### Neutral

- **Lilac Ground** (`ground`): the page background, and the text colour on plum fills. Over a blur it is the site's one frosted material: at 80% behind the header once the page scrolls, and at 75% in the stage's empty pane.
- **Raised Lilac** (`raised`): defined for a surface lifted above the ground. No shipped page uses it yet.
- **Soft Ink** (`ink-soft`): ledes, feature descriptions, and body copy on the reading pages.
- **Faint Ink** (`ink-faint`): the requirements line and its Mac icon, the "updated" line and its document icon, list markers, and the FAQ marker while its item is closed.
- **Ink tints**: the ink at 6% fills quiet buttons, at 8% draws the 2px rules, and at 10% is the hover fill for quiet buttons. The closing wordmark is the ink at 9%.

### Named Rules

**The Icon Rule.** A colour belongs on the site only if it is in the app icon. New surfaces use the existing tokens, and take no hue from anywhere else.

**The One Word Rule.** The highlighter marks one word in the landing headline. It is not a button colour, a background, or a second accent.

**The Wallpaper Rule.** The icon's colour field appears in one place, the stage. It is the only colour gradient on the site.

## Typography

**Display Font:** the system font (`system-ui`, with `-apple-system` and `sans-serif`)
**Body Font:** the same

**Character:** San Francisco on a Mac, set bold and tight. The owner chose the system font, and Clair has no wordmark, so the name is set in it as well. No font files are loaded.

### Hierarchy

- **Display** (700, `clamp(2.25rem, 11.2vw, 6rem)`, line-height 1, tracking -0.035em): the landing headline. Below 640px the line-height is 1.05 and the tracking -0.025em. The page titles of the FAQs and the privacy policy use the same weight and tracking at 6rem from 640px up.
- **Headline** (700, 1.875rem, tracking -0.025em): feature titles, and the privacy policy's lead sentence (2.25rem from 640px up, line-height 1.25).
- **Title** (700, 1.5rem): FAQ questions, the section heading in the privacy policy, and the name in the header.
- **Lede** (500, 1.5rem; 1.25rem below 640px, Soft Ink): the one line under the landing headline.
- **Body** (400, 1.25rem, line-height 1.5, Soft Ink): running copy on the reading pages, held to 42rem (44.5rem for FAQ answers).
- **Body compact** (500, 1.125rem, line-height 1.375, Soft Ink): feature descriptions, held to 16rem so each wraps to two or three lines.
- **Label** (700, 1.125rem): buttons and header links.
- **Caption** (700, 0.875rem): the requirements line in Faint Ink, and the licence badge with 0.025em tracking.

### Named Rules

**The Two Weights Rule.** Headings, labels, and captions are 700. Running copy is 400 on the reading pages and 500 on the landing page. No other weights are used.

**The Wrap Rule.** Headings wrap balanced and paragraphs wrap pretty. This is set once in the base layer.

## Layout

Each page is a column: header, main, footer, at least the height of the viewport. The header stays at the top of the window as the page scrolls. Gutters are 1.5rem, and 2rem from 640px up; the landing page widens them to 9rem from 1280px up.

The landing page is centred and narrows as it goes down: the header runs up to 112rem, the stage up to 80rem, the features up to 72rem, and the headline block up to 64rem. The stage is 2:1 from 640px up and 5:3 below. The features are a grid of four columns from 1024px, two from 640px, and one below, with 2rem between columns and 4rem between rows (3rem below 640px). Sections are 5rem to 7rem apart.

The reading pages are one left-aligned column of 48rem, with the title 5rem below the header from 640px up and 2rem below. The privacy policy's closing section starts 4rem below its lead.

Below 640px the header keeps the icon, the name, and an icon-only FAQs button with a tinted fill. The header's download button and the "View source" button are hidden, leaving one centred download button under the headline, with the requirements line beneath it. The header's Source link appears from 1024px.

## Elevation & Depth

The system is flat. Surfaces are told apart by the ink tints, not by shadows or borders. Two things are lifted, both with plum-tinted shadows.

One thing floats without a shadow: the header. Once the page has scrolled more than 8px it takes the ground at 80% over a 24px blur and a 1px hairline along its lower edge, arriving over 300ms. At the top of the page it has neither.

### Shadow Vocabulary

- **Solid button** (`box-shadow: 0 20px 25px -5px, 0 8px 10px -6px`, coloured with the ink at 25%): under the solid download button. On hover the button rises 2px and the shadow grows to `0 25px 50px -12px` with the ink at 30%. In dark appearance the shadow is black at 40%, and 50% on hover.
- **Stage window** (`box-shadow: 0 2rem 4rem -1rem rgb(38 10 58 / 0.55)`): under the window on the wallpaper.

### Named Rules

**The Two Shadows Rule.** Only the solid download button and the stage's window cast a shadow. Tinted buttons, badges, the header, and reading-page content stay flat.

## Shapes

Rounded rectangles throughout, with the radius following the size of the thing: badges are gently rounded (0.5rem), the focus area of an FAQ question a little more (0.75rem), buttons and header links more again (1rem), and the stage has the largest corners (2.5rem, or 2rem below 640px). The window on the stage has 1rem corners, or 0.5rem below 640px.

There are no outlines on controls. The only lines are the 2px rules in the ink at 8% between FAQ items, and the 1px hairline under the header once the page scrolls.

Icons are drawn for the site with round caps and joins in one stroke weight per set: feature icons on a 48px grid with a 3.5px stroke, interface icons on a 24px grid with a 2.25px stroke. One part of an icon may be filled to mark the current item, as in the tabs, Spaces, and split-tabs icons. Detail inside a shape may drop to 1.75px, as in the FAQs and Mac icons. The interface set holds FAQs, code, GitHub, back, Mac, document, and lock. The FAQ marker is drawn in its own item. The GitHub mark is the one borrowed shape; the Mac icon is drawn after the Finder's face.

The app icon and logo are the owner's artwork. The site's one logo is `app/assets/images/logo.svg`, the icon's fully detailed drawing, which the `ClairLogo` component draws inline so it stays sharp at any resolution. Use it, and never redraw it.

## Components

### Buttons

Large and plain, with an icon before the label.

- **Shape:** 3.75rem tall, 1rem corners, 1.25rem padding before the icon and 1.5rem after the label, 0.75rem between icon and label, 1.5rem icons.
- **Solid:** Plum Ink fill with Lilac Ground text and the solid-button shadow. This is the page's primary action, the download. It appears under the headline and again at the end of the landing page.
- **Tinted:** the ink at 6% with Plum Ink text and no shadow, 10% on hover. Used for the header's copy of the download and for "View source", which also carries the licence badge.
- **Hover / Focus:** transitions run for 300ms on an ease-out-expo curve (`cubic-bezier(0.16, 1, 0.3, 1)`). The solid button rises 2px, and the download arrow, drawn on the interface set's 2.25px stroke, drops 2px into its tray. Every button scales to 0.98 while pressed. Focus is a 3px Focus Pink outline, 3px off the edge, on every focusable element.

### Chips

- **Licence badge:** Plum Ink fill, Lilac Ground text, 0.5rem corners, inside the "View source" button.

### Navigation

- **Header:** the 40px app icon and the name on the left; FAQs, Source, and the tinted download on the right. Header links are the height and shape of buttons, with no fill until hover (the ink at 6%). The header is sticky, and takes its frosted backdrop and hairline once the page scrolls (see Elevation & Depth).
- **Back arrow:** away from the landing page, hovering or focusing the icon and name swaps the app icon for the back arrow. Over 300ms on the ease-out-expo curve the icon slides out to the left, narrowing and fading, while the arrow comes in from the right at 2rem with its blur clearing. On the landing page the icon does not move.
- **Footer:** the ghost wordmark alone (see Ghost wordmark).
- **Text link:** inside running copy, weight 600 with a 0.1em underline in the ink at 30%, offset 0.2em. The underline becomes full ink on hover.
- **Links that leave the site:** links to GitHub and Wikipedia, in the header, the "View source" button, and running copy, open in a new tab. Links between the site's pages, email links, and the download button stay in the same tab. An outgoing link carries no extra icon or styling.

### Stage

The stage is the wallpaper in a 2:1 box with 2.5rem corners. A window sits on it, 84% wide, starting 11% from the top, and running off the bottom edge. The window holds a real screenshot of Clair when `app/assets/screenshots/window.*` exists. Until then it is a frosted pane (the ground at 75% over a blur) holding only the app icon.

### Requirements line

Under each download button: the Mac icon at 1.25rem and the requirements in Caption type, both Faint Ink, 0.5rem apart and centred. It sits 1.25rem below the button under the headline and 1.75rem below the one that closes the landing page.

### Feature item

A feature icon (3.5rem, or 4rem from 640px up) above a Headline title and a Body compact description, centred. Hovering anywhere on the item makes the icon act out its feature: the Command key turns a quarter, the bolt strikes, the eye is struck through again, the globe turns, the current tab and the current Space change places with their neighbour, the peeked page comes forward, and the split pages part. Moving parts turn and scale about their own centres over 500ms on the ease-out-expo curve; the strike draws over 600ms and the globe turns over 900ms. Nothing else in the item moves.

### FAQ item

A native `details` element, one open at a time. Without JavaScript the items share one name, so the browser closes the other; with it, the item's script closes the other itself, so the closing one can animate. The question is Title type beside a 1.5rem marker in Faint Ink: two strokes on the interface set's grid and weight, drawn in the item itself, that make a plus. Hovering a question moves nothing. When the item opens, the horizontal stroke turns 180 degrees and the vertical one shrinks to nothing as it turns 80 degrees, both about the centre over 300ms, so the plus becomes a minus, and the marker darkens to Plum Ink over 300ms. Closing reverses them. The answer is Body type, indented 2.5rem to align with the question. Items are separated by 2px rules.

The answer's height eases open and shut over 300ms on the standard curve (`cubic-bezier(0.4, 0, 0.2, 1)`), in every browser. Opening, the answer fades in over 300ms after a 150ms delay, once the height is under way; closing, it fades out over 200ms. An item clicked again while it is closing turns back from where it is. The browser opening an item itself, as find-in-page does, closes the open one in the same way.

### Highlighter

A bar of the `mark` colour behind one word, covering the lower half of the line (from 46% to 97% of its height) and reaching 0.07em past the word on each side. On load it swipes in from the left over 700ms, after a 550ms delay. The word itself is never hidden.

### Ghost wordmark

The name, closing every page: weight 700 at `clamp(9rem, 36vw, 34rem)`, in the ink at 9%, cut off at 0.6em and fading to nothing toward the bottom. It is decorative and hidden from assistive technology.

### Load motion

On the landing page the headline, lede, buttons, and stage rise in once, 120ms apart: 0.75rem of travel, a 6px blur clearing, and a fade, over 800ms on the ease-out-expo curve.

### Page transition

Moving between pages, the old page leaves before the new one enters. It fades out 0.5rem upward under a 6px blur, and the next rises in from 0.75rem below as its blur clears, each over 300ms on the ease-out-expo curve. The header and footer stay in place.

### Reduced motion

When the visitor prefers reduced motion the load animations do not run, the FAQ answers open and close at once, and one global rule cuts every other animation and transition to nothing. States still change; they just do not travel.

## Do's and Don'ts

### Do:

- **Do** take every colour from the tokens in `app/assets/css/main.css`, so that light and dark stay in step.
- **Do** use weight 700 for headings, labels, and captions, and Soft Ink for running copy.
- **Do** keep one solid button per view, and make every other control tinted or unfilled.
- **Do** tell surfaces apart with the ink tints (6% at rest, 10% on hover), and draw rules in the ink at 8%.
- **Do** draw new icons in the existing sets: round caps and joins, 3.5px on a 48px grid or 2.25px on a 24px grid.
- **Do** keep every animation under the reduced-motion check or the global reduced-motion rule, as the shipped ones are.
- **Do** make hover motion act out what the thing does, on the ease-out-expo curve, within 300ms to 900ms.
- **Do** keep reading copy within 42rem.

### Don't:

- **Don't** add a hue that is not in the app icon.
- **Don't** use the highlighter on more than one word of a page, or as a fill for a control.
- **Don't** use the wallpaper, or any other colour gradient, outside the stage.
- **Don't** add shadows beyond the solid button and the stage's window.
- **Don't** outline controls or put content in bordered cards. The 2px rules between FAQ items and the hairline under the scrolled header are the only lines.
- **Don't** show a drawn imitation of Clair's interface. The stage holds a real screenshot or the app icon.
- **Don't** redraw or recolour the app icon or logo.
- **Don't** load a web font. The system font is the owner's choice.
- **Don't** animate content on scroll. The header taking its backdrop is the only thing scrolling changes.
