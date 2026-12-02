---
name: Clair
description: The website for Clair, a native web browser for macOS. A calm, picture-led page lit by the sky in Clair's mark.
colors:
  action: "#4352bf"
  action-hover: "#3a479f"
  on-action: "#ffffff"
  marker: "#e2e5fb"
  on-marker: "#2c378f"
  field-sky: "#d9defa"
  field-lilac: "#e6ddf6"
  field-rose: "#f2d2de"
  field-sun: "#fdeec4"
  on-field: "#2a2c4a"
  pane: "rgb(255 255 255 / 0.62)"
  pane-line: "rgb(255 255 255 / 0.9)"
  dawn-1: "#d3d9fb"
  dawn-2: "#e3dbf7"
  dawn-3: "#f6dfe6"
  dawn-4: "#fbe7db"
  bg: "#fbe7db"
  bg-soft: "rgb(255 255 255 / 0.55)"
  ink: "#1a1b2e"
  ink-soft: "#55587a"
  line: "rgb(26 27 46 / 0.13)"
  line-strong: "rgb(26 27 46 / 0.3)"
  bar: "rgb(255 255 255 / 0.74)"
  action-dark: "#98a4f2"
  action-hover-dark: "#b3bcf7"
  on-action-dark: "#10122a"
  marker-dark: "#2a3070"
  on-marker-dark: "#dfe3ff"
  field-sky-dark: "#2b3272"
  field-lilac-dark: "#3d3573"
  field-rose-dark: "#54366c"
  field-sun-dark: "#6a3f5a"
  on-field-dark: "#eeeffa"
  pane-dark: "rgb(255 255 255 / 0.07)"
  pane-line-dark: "rgb(255 255 255 / 0.16)"
  dawn-1-dark: "#151a45"
  dawn-2-dark: "#221d4a"
  dawn-3-dark: "#2e1f47"
  dawn-4-dark: "#33213f"
  bg-dark: "#33213f"
  bg-soft-dark: "rgb(255 255 255 / 0.06)"
  ink-dark: "#eeeffa"
  ink-soft-dark: "#a9acca"
  line-dark: "rgb(255 255 255 / 0.13)"
  line-strong-dark: "rgb(255 255 255 / 0.3)"
  bar-dark: "rgb(34 26 56 / 0.78)"
typography:
  display:
    fontFamily: "Spectral, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(3.25rem, 1.6rem + 7vw, 6rem)"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Spectral, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(2.25rem, 1.4rem + 3.4vw, 3.75rem)"
    fontWeight: 300
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  tour-title:
    fontFamily: "Spectral, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(2rem, 1.5rem + 2vw, 3rem)"
    fontWeight: 300
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  subhead:
    fontFamily: "Spectral, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(1.875rem, 1.4rem + 2vw, 2.75rem)"
    fontWeight: 300
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Spectral, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(1.5rem, 1.25rem + 1vw, 1.875rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  prose:
    fontFamily: "Spectral, Iowan Old Style, Palatino Linotype, Georgia, serif"
    fontSize: "clamp(1.1875rem, 1.1rem + 0.5vw, 1.375rem)"
    fontWeight: 300
    lineHeight: 1.55
  lead:
    fontFamily: "Albert Sans, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "clamp(1.125rem, 1rem + 0.6vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Albert Sans, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Albert Sans, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Albert Sans, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: "1.5rem"
  button:
    fontFamily: "Albert Sans, system-ui, -apple-system, Helvetica Neue, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  focus: "6px"
  pane: "clamp(0.6rem, 0.4rem + 0.8vw, 1rem)"
  field: "clamp(1.25rem, 0.9rem + 1.4vw, 2rem)"
  pill: "999px"
spacing:
  gutter: "clamp(1.25rem, 5vw, 3rem)"
  width: "75rem"
  section: "clamp(5rem, 3rem + 8vw, 9.5rem)"
  head: "clamp(2.5rem, 2rem + 2.5vw, 4rem)"
  split-gap: "clamp(1.5rem, 0.5rem + 4vw, 5rem)"
  row: "1.6rem"
  nav-offset: "6.5rem"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0.85em 1.5em"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
    textColor: "{colors.on-action}"
  text-link:
    textColor: "{colors.action}"
  text-link-hover:
    textColor: "{colors.action-hover}"
  nav-bar:
    backgroundColor: "{colors.bar}"
    rounded: "{rounded.pill}"
    padding: "0.375rem"
  nav-link:
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 0.95rem"
  nav-link-current:
    backgroundColor: "{colors.marker}"
    textColor: "{colors.on-marker}"
  nav-download:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1.1rem"
  nav-download-hover:
    backgroundColor: "{colors.action-hover}"
  picture-field:
    backgroundColor: "{colors.field-sky}"
    textColor: "{colors.on-field}"
    rounded: "{rounded.field}"
  picture-pane:
    backgroundColor: "{colors.pane}"
    rounded: "{rounded.pane}"
  tour-title:
    textColor: "{colors.ink-soft}"
    typography: "{typography.tour-title}"
  tour-title-current:
    textColor: "{colors.ink}"
  panel-soft:
    backgroundColor: "{colors.bg-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "clamp(1.5rem, 0.8rem + 3vw, 3.5rem)"
  panel-source:
    backgroundColor: "{colors.field-sun}"
    textColor: "{colors.on-field}"
    rounded: "{rounded.field}"
    padding: "clamp(2rem, 1rem + 5vw, 5rem)"
  list-row:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "1.6rem 0"
---

# Design System: Clair

## Overview

**Creative North Star: "The Sky in the Mark"**

Clair's mark is a disc of sky: periwinkle at the top, then lilac, rose and peach, with a small sun in the counter of the C. The site is that sky at dawn. The section that opens the page runs down through the four dawn colours, and the last of them, a pale peach, is the ground the rest of the page stands on. The text is an indigo-black, one twilight indigo carries every action, and large rounded fields in the mark's sky colours hold the pictures, in the order they appear in the mark. The page starts blue, stands on peach and ends in sun.

The system is calm and picture-led. Pictures are big and shown one at a time, type is light, and there is room between things: a section starts 5rem to 9.5rem below the last. Headlines are set in a light serif (Spectral 300) and everything a visitor reads at length or acts on is in Albert Sans, the face of Clair's wordmark. A floating pill bar stays at the top and slides a soft marker to the section being read. Colour is flat everywhere but the opening section, which holds the page's one gradient.

Every colour is a token with a light and a dark value, switched by `prefers-color-scheme`. In the dark scheme the same sky is seen before first light: the dawn runs from deep indigo to plum, the ground is that plum, the fields stand a step brighter than it, and the action colour lightens to stay legible. The mark is a file (`app/assets/brand/logo.svg`) that may be replaced, so nothing in the layout is built on its geometry.

**Key Characteristics:**

- A dawn gradient over the opening section, ending in the colour of the ground: pale peach in light, deep plum in dark.
- One action colour; the sky colours are surfaces, never controls.
- Sky fields in the mark's order down the page: periwinkle, lilac, rose, sun.
- Light serif headlines over a sans text face; no uppercase, no letterspaced labels.
- Large rounded picture fields holding a pane shaped like the thing pictured, one picture at a time.
- Pill-shaped controls; a floating pill nav with a sliding marker.
- Flat surfaces; only the floating bar and a filled capture cast a shadow.
- Light and dark schemes from the same token names.

## Colors

A warm dawn ground under indigo ink, a single indigo for action, and four fields drawn from the gradient of Clair's mark.

### Primary

- **Twilight Indigo** (`action`, dark: `action-dark`): the one action colour. Fills the Download button and the nav's Download pill, colours text links, the focus outline, and the plus sign of a question under the pointer. It is darker on hover in the light scheme (`action-hover`) and lighter on hover in the dark scheme (`action-hover-dark`).
- **On Action** (`on-action`, dark: `on-action-dark`): text and icons on an indigo fill. White in light; near-black indigo in dark, because the dark action colour is a light tint.
- **Marker Wash** (`marker`) and **Marker Ink** (`on-marker`): the pale indigo pill that slides behind the current nav link, and the text on it. The same pair colours selected text.

### Secondary

The sky fields. They are surfaces for pictures and for the closing panel, in a fixed order.

- **Periwinkle Field** (`field-sky`): the top of the sky. Picture fields in Privacy.
- **Lilac Field** (`field-lilac`): picture fields in Native.
- **Rose Field** (`field-rose`): alternates with lilac among the Native features. Deeper than the rose of the dawn, so it holds against the peach ground.
- **Sun Field** (`field-sun`): the foot of the page. The field behind the About card, and the closing panel.
- **Field Ink** (`on-field`): all text set on a sky field.
- **Pane** (`pane`) and **Pane Line** (`pane-line`): the translucent white surface of an empty picture pane and its 1px edge. In the dark scheme both drop to a faint white veil.

### Neutral

- **Dawn Periwinkle, Dawn Lilac, Dawn Rose, Dawn Peach** (`dawn-1` to `dawn-4`): the four stops of the opening section's gradient, from the top of the mark's sky to the bottom. In the dark scheme they run from deep indigo to plum.
- **Dawn Ground** (`bg`): the page. It is the last dawn colour (`dawn-4`), so the gradient ends in the ground with no seam: pale peach in light, deep plum in dark.
- **Soft Ground** (`bg-soft`): a translucent white veil over the ground. The one recessed panel, holding the table of what Clair still contacts.
- **Indigo Ink** (`ink`): headlines and body text.
- **Soft Ink** (`ink-soft`): leads, secondary paragraphs, table headings, nav links at rest, the requirements line, and the titles of tour items that are not current.
- **Hairline** (`line`): 1px rules between list rows, above the craft pair, and the nav bar's edge. Translucent ink in light and translucent white in dark.
- **Strong Hairline** (`line-strong`): the same ink at more than twice the strength. Rules inside the contacts table, where the ground is Soft Ground, and the scrollbar thumb.
- **Bar Glass** (`bar`): the nav bar's translucent ground over an 18px blur. White at 74% in light; a plum-indigo at 78% in dark.

### Named Rules

**The Sky Order Rule.** Fields follow the mark from top to bottom: periwinkle, lilac, rose, sun. A section lower on the page never takes a colour from higher in the sky than the section above it. Neighbouring colours may alternate inside one section, as lilac and rose do among the features. Peach is the ground and is not a field.

**The One Indigo Rule.** Anything a visitor can press or follow is Twilight Indigo or sits on it. Sky colours are never used for a button, a link or a state.

**The Neighbours Only Rule.** A gradient is vertical and runs between sky colours that are adjacent in the mark, in sky order. The build has one: the dawn over the opening section (`dawn-1` 0%, `dawn-2` 38%, `dawn-3` 70%, `dawn-4` 100%), which must end in the ground colour. Everything else is a flat fill.

**The Tinted by the Ground Rule.** What lies directly on the ground takes its colour from it: hairlines are translucent ink, and Soft Ground and the pane are translucent white. None of them is given an opaque value, so they hold on the peach, on the plum and over the gradient alike.

**The Two Schemes Rule.** A colour is used through its token, never as a literal, so both schemes hold. A new colour gets a light and a dark value in `app/assets/css/main.css` before it is used.

## Typography

**Display Font:** Spectral (with Iowan Old Style, Palatino Linotype, Georgia, serif)
**Body Font:** Albert Sans (with system-ui, -apple-system, Helvetica Neue, sans-serif)

**Character:** A light, bookish serif at large sizes against a plain geometric sans for everything functional. The serif brings the calm; the sans is the wordmark's own face and keeps the page reading as a product, not a magazine. Both are served from the site itself (`app/assets/fonts/`), under the SIL Open Font License. Spectral is loaded at 300, 300 italic and 400; Albert Sans is one variable file.

### Hierarchy

- **Display** (Spectral 300, `clamp(3.25rem, 1.6rem + 7vw, 6rem)`, line-height 1, tracking -0.035em): the page's one `h1`.
- **Headline** (Spectral 300, `clamp(2.25rem, 1.4rem + 3.4vw, 3.75rem)`, 1.06, -0.025em): one per section. Balanced wrapping; at most 17em wide where it leads a section.
- **Tour title** (Spectral 300, `clamp(2rem, 1.5rem + 2vw, 3rem)`, 1.08, -0.02em): the title of each item in a picture tour, a stance or a feature. Below 53.75rem it is `clamp(1.75rem, 1.4rem + 1.6vw, 2.25rem)`.
- **Subhead** (Spectral 300, `clamp(1.875rem, 1.4rem + 2vw, 2.75rem)`, 1.15, -0.02em): opens a part within a section.
- **Title** (Spectral 400, `clamp(1.5rem, 1.25rem + 1vw, 1.875rem)`, 1.15, -0.015em): item titles: a list row, a question, a craft item, the heading of the contacts panel.
- **Prose** (Spectral 300, `clamp(1.1875rem, 1.1rem + 0.5vw, 1.375rem)`, 1.55): long first-person reading text, as in About. Its italic marks an aside.
- **Lead** (Albert Sans 400, `clamp(1.125rem, 1rem + 0.6vw, 1.375rem)`, 1.5, Soft Ink): the sentence under a headline. At most 34em wide.
- **Body** (Albert Sans 400, 1.0625rem, 1.6): paragraphs. Measures are capped at 26em to 34em. Beside a tour title the paragraph is Soft Ink at `clamp(1.0625rem, 1rem + 0.35vw, 1.25rem)` and 1.55.
- **Small** (Albert Sans 400, 0.9375rem, 1.6, Soft Ink): requirements, sources, the colophon.
- **Label** (Albert Sans 500, 0.9375rem, line-height 1.5rem): nav links. Weight 600 on the nav's Download pill.
- **Button** (Albert Sans 600, 1.125rem, 1.2): the primary button.

Table text is Albert Sans at 1rem with tabular figures; its column headings are 0.875rem at weight 500 in Soft Ink.

### Named Rules

**The Serif Speaks, the Sans Works Rule.** Spectral sets headings, the definition line, picture captions and first-person prose. Albert Sans sets everything a visitor scans or operates: leads, body, tables, nav, buttons, links, fine print.

**The Light Serif Rule.** Spectral is used at weight 300 from Subhead upward and at 400 only at Title size and below. Tracking is always negative on serif headings, tightening as size grows. Nothing is set in capitals and nothing is letterspaced wider than normal.

**The Light Italic Rule.** Italic is Spectral 300 only; no other italic file is served. It marks a word from another language and an aside in prose. Text set at 400 is never italicised, because the browser would have to fake it.

**The Three Sans Weights Rule.** Albert Sans appears at 400 for reading, 500 for links and labels, and 600 for buttons, row headings in a table and the state line of an empty picture slot.

## Layout

One centred column, at most 75rem wide, with a gutter of `clamp(1.25rem, 5vw, 3rem)` each side. Sections stack with `clamp(5rem, 3rem + 8vw, 9.5rem)` of space above each. A section opens with a left-aligned headline and lead, 1.5rem apart, and `clamp(2.5rem, 2rem + 2.5vw, 4rem)` before its content.

The opening section is the exception twice over. Its dawn gradient runs the full width of the window, behind the nav bar, while its content keeps the column; and it is the only part of the page that is centred. Its picture closes it, `clamp(3rem, 2rem + 4vw, 5rem)` below the text, as a whole pane on the gradient with no field of its own.

Inside the column, three arrangements recur:

- **Picture tour** (`PictureTour`). A run of items shown one picture at a time, because the owner asked that pictures never sit side by side and that no picture scroll sideways. Text and picture share a 5:7 split (7:5 when the picture is on the left), `clamp(1.5rem, 0.5rem + 4vw, 5rem)` apart. Each item's text takes at least 64svh and is centred in it; the picture stays in the middle of the screen (a sticky 4:3 stage) and changes to the item whose text is nearest the middle. Privacy uses it with the picture on the right, the Native features with it on the left.
- **Sticky split.** A 5:7 grid (4:7 for About) with the same gap: the headline or picture on the left sticks 6.5rem from the top while a list or story on the right scrolls past it.
- **Ruled rows.** A list where each row has a 1px Hairline above it and 1.6rem of padding, closed by a rule beneath the last row.

A picture that is not in a tour takes the full width of the column. Two columns of text may sit side by side, as the craft pair does; two pictures may not.

Text keeps a reading measure even when its column is wide: 26em to 34em for sans, 36rem for serif prose.

Responsive behaviour is by reflow, not by hiding content. Below 53.75rem every split becomes one column and sticky elements are released; a picture tour stops being sticky too, and every item carries its own picture above its text, `clamp(3rem, 2rem + 5vw, 4.5rem)` from the next item. Below 40rem wide pictures change to a 4:3 ratio so the pane keeps a usable height, the craft pair stacks, and the table turns into one stacked block per row with its headings kept for assistive technology. Below 47.5rem the nav bar spans the width and its links scroll sideways with the ends faded, the current link kept in view. That is the one thing on the page that scrolls sideways.

Type and space scale fluidly with `clamp()`; the one type size that steps at a breakpoint is the tour title.

## Elevation & Depth

The page is flat. Depth comes from tone: a sky field on the Dawn Ground, a paler pane on the field, a soft panel one veil lighter than the ground. Fields and panels have no shadow and no border.

Two things are lifted, because both sit above something else: the floating nav bar, and a real capture once it fills a pane.

### Shadow Vocabulary

- **Float** (`box-shadow: 0 1px 2px rgb(26 27 46 / 0.06), 0 12px 32px -12px rgb(26 27 46 / 0.18)`; dark: `0 1px 2px rgb(0 0 0 / 0.4), 0 12px 32px -12px rgb(0 0 0 / 0.6)`): a tight contact shadow with a soft, ink-tinted spread beneath. Token `--shadow`.

### Named Rules

**The Two Lifts Rule.** Only the nav bar and a filled picture pane carry the Float shadow. An empty pane has none; it is a pale surface with a 1px Pane Line.

**The One Glass Rule.** The nav bar is the only blurred surface (`blur(18px) saturate(1.5)` under Bar Glass). Panes and the soft panel are translucent white with no blur.

## Shapes

Soft and round, at three sizes. Controls are full pills (999px): buttons, the nav bar, its links and its marker. Large surfaces, meaning picture fields and the two panels, take a generous fluid radius (`clamp(1.25rem, 0.9rem + 1.4vw, 2rem)`). A pane inside a field takes about half that (`clamp(0.6rem, 0.4rem + 0.8vw, 1rem)`), so the inner corner always reads as nested in the outer one. The opening picture's pane has no field around it and is rounder for its size (`clamp(0.9rem, 0.6rem + 1vw, 1.5rem)`).

Fields clip what they hold: a window pane runs off the field's lower edge with its top corners rounded and no bottom edge. Lines are 1px and used only as horizontal rules or as the edge of a pane or of the nav bar. Icons are drawn as 1.8px strokes with round caps on a 20-unit grid, in the current text colour. The focus outline is 2px of Twilight Indigo, offset 3px.

## Components

### Buttons

Calm and unmistakable: one filled pill per group of actions.

- **Shape:** full pill (999px).
- **Primary:** Twilight Indigo fill, On Action text, Albert Sans 600 at 1.125rem, padding 0.85em by 1.5em. An optional 1.1em stroke icon sits before or after the label, 0.6em away.
- **Hover / Focus / Active:** fill moves to `action-hover` over 0.2s; pressing scales the button to 0.98; focus shows the standard outline.
- **Companion link:** a primary button is paired with one text link beside it (gap 1.75rem), never with a second filled button.

### Text Links

- **Style:** Twilight Indigo, weight 500, no underline at rest; underlined and `action-hover` on hover. Underlines are 0.07em thick, offset 0.2em.
- **On a sky field:** the link takes Field Ink and is underlined at rest, since indigo is reserved for the button beside it there.

### Navigation

A floating pill, fixed 0.875rem from the top and centred, on Bar Glass with a 1px Hairline edge and the Float shadow.

- **Contents:** the mark (28px in a 2.5rem round hit area) linking to the top, one link per section, and a small Download pill.
- **Links:** Label type in Soft Ink, padding 0.5rem by 0.95rem. On hover or when current, Marker Ink.
- **Marker:** one Marker Wash pill slides behind the current link (0.5s, transform and width, on the system's ease). The current section is the last whose top has passed 40% of the viewport height.
- **Narrow screens:** the bar spans the width less 0.5rem each side; links scroll sideways under a fade mask, and the bar scrolls the current link to its centre, smoothly or at once under reduced motion.

### Picture Slot

The signature component: a sky field holding a pane in the shape of the thing pictured. Its `tone` picks the field: `sky`, `lilac`, `rose` or `sun`. A fifth tone, `clear`, has no field at all: the pane is shown whole, with all four corners and its full edge, on the page's own sky. It is used once, for the picture that opens the page.

- **Field:** flat sky colour, large radius, clipped, with a set aspect ratio (4:3 by default; 16:9 and 5:2 for wide pictures, 4:5 for a portrait card).
- **Pane kinds:** `window` is inset 11% from the top and 9% from the sides and runs off the bottom edge; `bar` (5:2), `sheet` (4:3) and `card` (5:7) float whole in the upper part of the field.
- **Empty:** the pane is Pane on a Pane Line edge, with nothing drawn in it. At the foot of the field a caption gives the state in Albert Sans 600 at 0.8125rem and, beneath it, what the capture will show in Spectral 400 at `clamp(1.0625rem, 0.95rem + 0.5vw, 1.3125rem)`. The opening picture may show the mark, centred, in its empty pane.
- **Filled:** in a `window` slot, an image or a silent looping video covers the pane from its top-left corner, the pane loses its edge and gains the Float shadow, and the caption goes. In a `bar`, `sheet` or `card` slot the capture keeps its own proportions: it is shown whole and centred on the field, inset 9% from the top and bottom and 10% from the sides, with the pane radius and the Float shadow on the capture itself. With reduced motion, the video is paused and given controls.

### Picture Tour

A run of items, each a tour title, a paragraph and a Picture Slot, that shows one picture at a time. It takes the side the picture stays on (right by default) and the heading level of its titles.

- **Stage:** every item's slot is stacked in one sticky 4:3 stage that holds the middle of the screen and never rises above 5.5rem from the top. Only the current one is visible.
- **Current item:** the one whose text is nearest the middle of the screen. Its title is Indigo Ink; the others are Soft Ink, changing over 0.5s.
- **Change:** the incoming picture fades in over 0.6s and settles over 0.9s from 1.5rem below at 0.985 scale; the outgoing one fades out in place.
- **Narrow screens:** below 53.75rem there is no stage. Each item shows its own slot above its title, and every title is Indigo Ink.

### Panels

- **Soft panel:** Soft Ground, large radius, padding `clamp(1.5rem, 0.8rem + 3vw, 3.5rem)`. Holds reference material such as the contacts table.
- **Closing panel:** flat Sun Field, large radius, padding `clamp(2rem, 1rem + 5vw, 5rem)`, Field Ink text, left-aligned headline, lead and a button with its companion link.

### Table

No box and no zebra. Each row has a 1px Strong Hairline above it and 1.1rem of padding; the first column is weight 600, the last is Soft Ink. Left-aligned, top-aligned, tabular figures.

### Rows and Questions

- **Rows:** a Title and a Soft Ink paragraph, 0.6rem apart, between Hairlines.
- **Questions:** a native disclosure in a row. The summary is a Title with a 1.25rem plus sign at the right in Soft Ink, which turns indigo on hover and rotates 45 degrees when open (0.4s). Where the browser can animate to an automatic height, the answer opens and closes over 0.45s; elsewhere it opens at once.

### Motion

One easing for everything: `cubic-bezier(0.16, 1, 0.3, 1)`. Colour changes take 0.2s to 0.25s, movement 0.4s to 0.5s, and a tour's picture change 0.6s to 0.9s. The opening picture rises once on load (1.1s, from 2.5rem below at 0.98 scale and 35% opacity). All of it collapses under `prefers-reduced-motion`, including scrolling asked for from script, which the stylesheet's rule does not reach.

## Do's and Don'ts

### Do:

- **Do** use the tokens in `app/assets/css/main.css` for every colour, and give any new colour a light and a dark value there.
- **Do** keep the sky in order down the page: the dawn gradient first, then periwinkle, lilac, rose and sun fields.
- **Do** keep `bg` equal to the last dawn colour, so the opening gradient ends in the ground.
- **Do** keep hairlines and Soft Ground translucent, so they tint with whatever they lie on.
- **Do** set headings in Spectral at weight 300 (400 at Title size and below) and working text in Albert Sans.
- **Do** make controls full pills and large surfaces `clamp(1.25rem, 0.9rem + 1.4vw, 2rem)` round, with a nested pane at about half that radius.
- **Do** show a picture in a Picture Slot, with the pane kind that matches what is pictured.
- **Do** show a run of pictures in a Picture Tour, one at a time, and a single picture at the full width of the column.
- **Do** leave a slot empty, with its caption naming the capture it waits for, until a real capture of Clair exists.
- **Do** keep one filled button per group of actions, with a text link as its companion.
- **Do** cap reading measures: 26em to 34em for sans text, 36rem for serif prose.
- **Do** load the mark and wordmark from `app/assets/brand/` as files, and swap the wordmark for its white version in the dark scheme.
- **Do** honour `prefers-reduced-motion` for every transition, for video, and for any scroll started from script.

### Don't:

- **Don't** draw, mock or generate a stand-in for a screenshot, a recording or the member card. An empty pane is the only placeholder.
- **Don't** put two pictures side by side, or make pictures or content scroll sideways. The nav bar's links on a narrow screen are the only sideways scroll.
- **Don't** use a sky colour for a button, a link or a state, or add a second action colour.
- **Don't** use the ground's peach as a field, or the `clear` tone anywhere but the opening picture.
- **Don't** add a second gradient, blend colours that are not neighbours in the mark, or run a colour gradient in any direction but top to bottom.
- **Don't** add shadows to fields, panels or empty panes, or blur anything but the nav bar.
- **Don't** set text in capitals, widen its letterspacing, or italicise anything but Spectral 300.
- **Don't** use pure white or pure black for a ground, or pure black for text; the ground is a dawn colour and the ink is tinted toward indigo. Pure white appears only as text on the indigo button and as a translucent veil: the pane, Soft Ground and the light scheme's Bar Glass.
- **Don't** redraw the mark, crop it, or build a layout that depends on its shape. The icon is still being explored and the file will change.
- **Don't** make the page read as a copy of The Browser Company's sites.
