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
  3xl: "1.5rem"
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
    padding: "6%"
  stage-window:
    backgroundColor: "rgb(241 241 241 / 0.85)"
    rounded: "16px"
  stage-button:
    backgroundColor: "oklch(0.27 0.065 322 / 0.85)"
    textColor: "{colors.ground}"
    rounded: "{rounded.4xl}"
    size: "5rem"
  stage-button-hover:
    backgroundColor: "{colors.ink}"
---

# Design System: Clair

<!-- impeccable:design-map -->

Name: Clair
Colors: primary: ink oklch(0.27 0.065 322); secondary: mark oklch(0.86 0.125 78); tertiary: focus oklch(0.64 0.24 352); neutral: ink-soft oklch(0.43 0.055 322); primary: ink-dark oklch(0.948 0.02 315) (+11 more in the sidecar)
Fonts: system-ui (display, headline, title, lede, body, body-compact, label, link, caption, badge)
Spacing: gutter 1.5rem, gutter-sm 2rem, control-height 3.75rem, control-gap 0.75rem, section 5rem, section-sm 6rem, read-column 48rem
Radius: md 0.375rem, lg 0.5rem, xl 0.75rem, 2xl 1rem, 3xl 1.5rem, 4xl 2rem, 5xl 2.5rem
North Star: "The Icon Tile"
Rules:

- The Icon Rule. A colour belongs on the site only if it is in the app icon. The two exceptions are a sponsor's logo and the inside of the stage's window, which is a picture of Clair in the app's, macOS's, and the shown pages' colours.
- The One Word Rule. The highlighter marks one word in the landing headline. The small picture of the home page inside the stage's window shows it on the same word; that is the same page pictured.
- The Wallpaper Rule. The icon's colour field appears in one place, the stage.
- The Guest Rule. A sponsor's logo is the sponsor's, shown as they supply it: unaltered, in their colours and gradients, in the version they make for a light ground and the one for a dark ground.
- The Weight Rule. Headings, labels, captions, and badges are 700; links are 600; running copy is 400 on the reading pages and 500 on the landing page. Inside the stage's window the type and symbols are the app's.
- The Wrap Rule. Headings wrap balanced and paragraphs wrap pretty, set once in the base layer.
- The Two Shadows Rule. Only the solid download button and the stage's window cast a shadow. The shadows inside the window are the app's own depth, part of the picture, and not site shadows.
  Elevation:
- Solid button: 0 20px 25px -5px, 0 8px 10px -6px
- Stage window: 0 32px 64px -16px rgb(38 10 58 / 0.55), in the window's own px, scaled with it
  Don't:
- Don't add a hue that is not in the app icon, except inside the stage's window.
- Don't tint, recolour, or redraw a sponsor's logo, or load it from the sponsor's site.
- Don't use the highlighter on more than one word of a page, or as a fill for a control.
- Don't use the wallpaper, or any other colour gradient of the site's own, outside the stage.
- Don't add shadows beyond the solid button and the stage's window; the shadows inside the window are the app's.
- Don't outline controls or put content in bordered cards; the stage's button is the one control with a border.
- Don't draw Clair's window loosely, or invent an interface for it: it is drawn from the app's own measurements and fills. Never show a live page in it with an `iframe`.
- Don't redraw or recolour the app icon or logo.
- Don't put a small label above a heading.
- Don't set text in Faint Ink at reduced opacity; below full strength it fails contrast.
- Don't load a web font.
- Don't animate content on scroll. The stage's scene starts only when the visitor presses play, and pauses off screen.
- Don't let anything play by itself for longer than a moment. A scene as long as the stage's waits for the visitor, plays once, and ends on replay.
  Map: app/assets/css/main.css
  Map: app/components/demo/
  Map: app/assets/images/logo.svg
  Map: app/assets/images/sponsors/
  Full: .impeccable/design-full.md (read a section when you need its detail)
