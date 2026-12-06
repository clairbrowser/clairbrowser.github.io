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

<!-- impeccable:design-map -->

Name: Clair
Colors: primary: ink oklch(0.27 0.065 322); secondary: mark oklch(0.86 0.125 78); tertiary: focus oklch(0.64 0.24 352); neutral: ink-soft oklch(0.43 0.055 322); primary: ink-dark oklch(0.948 0.02 315) (+11 more in the sidecar)
Fonts: system-ui (display, headline, title, lede, body, body-compact, label, caption)
Spacing: gutter 1.5rem, gutter-sm 2rem, control-height 3.75rem, control-gap 0.75rem, section 5rem, section-sm 6rem, read-column 48rem
Radius: lg 0.5rem, xl 0.75rem, 2xl 1rem, 4xl 2rem, 5xl 2.5rem
North Star: "The Icon Tile"
Rules:

- The Icon Rule. A colour belongs on the site only if it is in the app icon.
- The One Word Rule. The highlighter marks one word in the landing headline.
- The Wallpaper Rule. The icon's colour field appears in one place, the stage.
- The Two Weights Rule. Headings, labels, and captions are 700.
- The Wrap Rule. Headings wrap balanced and paragraphs wrap pretty.
- The Two Shadows Rule. Only the solid download button and the stage's window cast a shadow.
  Elevation:
- Solid button: 0 20px 25px -5px, 0 8px 10px -6px
- Stage window: 0 2rem 4rem -1rem rgb(38 10 58 / 0.55)
  Don't:
- Don't add a hue that is not in the app icon.
- Don't use the highlighter on more than one word of a page, or as a fill for a control.
- Don't use the wallpaper, or any other colour gradient, outside the stage.
- Don't add shadows beyond the solid button and the stage's window.
- Don't outline controls or put content in bordered cards.
- Don't show a drawn imitation of Clair's interface.
- Don't redraw or recolour the app icon or logo.
- Don't load a web font.
- Don't animate content on scroll.
  Do:
- Do take every colour from the tokens in `app/assets/css/main.css`, so that light and dark stay in step.
- Do use weight 700 for headings, labels, and captions, and Soft Ink for running copy.
- Do keep one solid button per view, and make every other control tinted or unfilled.
- Do tell surfaces apart with the ink tints (6% at rest, 10% on hover), and draw rules in the ink at 8%.
- Do draw new icons in the existing sets: round caps and joins, 3.5px on a 48px grid or 2.25px on a 24px grid.
- Do keep every animation under the reduced-motion check or the global reduced-motion rule, as the shipped ones are.
- (+2 more)
  Map: app/assets/css/main.css
  Map: app/assets/images/logo.svg
  Full: .impeccable/design-full.md (read a section when you need its detail)
