---
name: Alaala 2026 — Year-End Memory Box
description: An editorial memory box for LJ Caballero, from Karl Angelo Medina — twelve keepsakes on one thread, one sealed envelope with a letter that burns into a rose, and one heart to press.
colors:
  ink: "#180a2e"
  ink-deep: "#10061f"
  ink-soft: "#2a1350"
  ink-muted: "#6b4a76"
  violet: "#3b16b8"
  violet-deep: "#2b0e92"
  violet-bright: "#6a3dff"
  ultramarine: "#2a0d8a"
  magenta: "#ff2e93"
  berry: "#c91868"
  red-deep: "#a30f51"
  coral: "#ff5b47"
  orange: "#ff7a2f"
  marigold: "#ffb629"
  butter: "#ffe27a"
  cream: "#fff4e2"
  paper: "#fffaf1"
  paper-warm: "#f6e1bf"
  paper-light: "#f7e3c3"
  paper-shade: "#edcf9f"
  paper-deep: "#ebcfa2"
  blush: "#ffc4d8"
  seal-light: "#ff8fb3"
  seal-mid: "#e0246f"
  seal-deep: "#8f0d45"
  seal-shadow: "#7d0c3f"
  seal-rim: "#ff62a8"
  seal-inset: "#600834"
  gloss: "#ffffff"
  shadow: "#000000"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, Segoe UI, sans-serif"
    fontSize: "clamp(3.4rem, 8.4vw, 6rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  display-year:
    fontFamily: "Bricolage Grotesque Variable, Segoe UI, sans-serif"
    fontSize: "clamp(4.6rem, 20cqw, 9.2rem)"
    fontWeight: 800
    lineHeight: 0.82
    letterSpacing: "-0.055em"
  hero-title:
    fontFamily: "Bricolage Grotesque Variable, Segoe UI, sans-serif"
    fontSize: "clamp(2.05rem, 4.5vw, 3.8rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 4.6vw, 3.8rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque Variable, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 4.4vw, 3.6rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  body-sans:
    fontFamily: "Bricolage Grotesque Variable, Segoe UI, sans-serif"
    fontSize: "clamp(1.02rem, 1.35vw, 1.15rem)"
    fontWeight: 400
    lineHeight: 1.72
  body-serif:
    fontFamily: "Spectral, Georgia, Times New Roman, serif"
    fontSize: "clamp(1rem, 1.18vw, 1.08rem)"
    fontWeight: 400
    lineHeight: 1.76
  letter-serif:
    fontFamily: "Spectral, Georgia, Times New Roman, serif"
    fontSize: "clamp(1rem, 1.3vw, 1.14rem)"
    fontWeight: 400
    lineHeight: 1.82
  hand:
    fontFamily: "Caveat Variable, Segoe Script, cursive"
    fontSize: "clamp(1.45rem, 2.8vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.1
  label:
    fontFamily: "Courier Prime, Courier New, monospace"
    fontSize: "clamp(0.6rem, 1.5vw, 0.74rem)"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.1em"
  label-small:
    fontFamily: "Courier Prime, Courier New, monospace"
    fontSize: "0.76rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.06em"
  keepsake-display:
    fontFamily: "Bricolage Grotesque Variable, Segoe UI, sans-serif"
    fontSize: "clamp(1.8rem, 6.8cqw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
rounded:
  none: "0px"
  hairline: "1px"
  subtle: "2px"
  focus: "6px"
  print: "3px"
  sheet: "4px"
  pill: "999px"
  circle: "50%"
spacing:
  page-pad: "clamp(1.15rem, 4vw, 4.25rem)"
  max-width: "1440px"
  section-y: "clamp(4rem, 9vw, 7rem)"
  hero-top: "clamp(6rem, 14vh, 8.5rem)"
  chapter-gap: "clamp(4.5rem, 9vw, 8.5rem)"
  envelope-width: "min(100%, 44rem)"
  letter-width: "min(100%, 47rem)"
components:
  envelope-seal:
    backgroundColor: "{colors.berry}"
    textColor: "{colors.paper}"
    rounded: "{colors.circle}"
    size: "clamp(3.9rem, 13.2cqw, 5.8rem)"
  photo-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{colors.print}"
    padding: "0.62rem"
  letter-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{colors.print}"
    padding: "clamp(1.6rem, 5vw, 4rem) clamp(1.3rem, 5.5vw, 4.5rem)"
  love-button:
    backgroundColor: "{colors.berry}"
    textColor: "{colors.cream}"
    rounded: "{colors.circle}"
    size: "clamp(8.8rem, 21vw, 11.5rem)"
  envelope-close:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{colors.pill}"
    padding: "0.72rem 1.3rem"
  chapter-node:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{colors.circle}"
    size: "var(--spine)"
  skyrim-slide:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "2px"
    padding: "clamp(1rem, 3.2cqw, 1.6rem)"
  burn-button:
    backgroundColor: "{colors.berry}"
    textColor: "{colors.paper}"
    rounded: "{colors.pill}"
    padding: "0.8rem 1.65rem 0.8rem 1.35rem"
  rose-stage:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "4px"
    width: "min(100%, 52rem)"
  music-pill:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{colors.pill}"
---

# Design System: Alaala 2026 — Year-End Memory Box

<!-- impeccable:design-map -->
Name: Alaala 2026 — Year-End Memory Box
Colors: primary: marigold #ffb629; secondary: magenta #ff2e93; tertiary: violet #3b16b8; neutral: ink #180a2e; primary: butter #ffe27a; secondary: berry #c91868; secondary: red-deep #a30f51 (+23 more in the sidecar)
Fonts: Bricolage Grotesque Variable (display, display-year, hero-title, headline, title, body-sans, keepsake-display); Spectral (body-serif, letter-serif); Caveat Variable (hand); Courier Prime (label, label-small)
Type sizes: display clamp(3.4rem, 8.4vw, 6rem), display-year clamp(4.6rem, 20cqw, 9.2rem), hero-title clamp(2.05rem, 4.5vw, 3.8rem), headline clamp(2rem, 4.6vw, 3.8rem) (+8 more in the frontmatter)
Spacing: page-pad clamp(1.15rem, 4vw, 4.25rem), max-width 1440px, section-y clamp(4rem, 9vw, 7rem), hero-top clamp(6rem, 14vh, 8.5rem), chapter-gap clamp(4.5rem, 9vw, 8.5rem) (+2 more in the frontmatter)
Radius: none 0px, hairline 1px, subtle 2px, focus 6px, print 3px, sheet 4px, pill 999px, circle 50%
North Star: "Alaala 2026 — the year-end memory box."** The site is not a blog, a landing page or a film landing template. It is a box of twelve keepsakes laid out on an ink-violet desk at 11:58 PM on December 31, 2026, with one red thread sewing them together. Each chapter o...
Rules:
- The Sunset Palette Rule. Keep the approved sunset theme: ink-violet night, violet sky, magenta/berry/coral heat and marigold/butter sun.
- The Vertical Horizon Rule. Sunset hues run into each other only as vertical sky gradients (hero, final CTA orb, placeholder prints).
- (+5 more)
Don't:
- Don't return to a blog layout, a generic hero with "A whole year, one favorite person", glass cards, sidebars, author cards or template pill stacks.
- Don't drift the palette to navy/red/gold/teal or add new accent hues outside the sunset family.
- Don't use gradient-clipped text, coloured halo glows, rounded app containers, emoji as icons or generic AI phrasing ("unforgettable journey", "cherished moments").
- Don't let the mobile envelope clip the stamp, postmark or "my mi amore / from Karl" lines, and don't let the fixed header cover the top of the opened letter.
- Don't invent photos, forgiveness, official relationship labels or milestones not present in `src/data/story.ts`.
- Don't add another competing showpiece beyond the envelope opening, the burn → rose transform and the music-pill unlock; everything else stays restrained.
Components (15): Taped print (`PhotoCard`), Keepsake artifact (`KeepsakeArt`), Envelope, Letter sheet, Burn → rose, Music pill, Love button, Taped Print, Keepsake Artifact, Letter Sheet, Love Button, Envelope Close Pill, Skyrim Deck Window, Burn to Rose, Music Pill
Map: public/photos/
Map: src/data/story.ts
Full: .impeccable/design-full.md (read a section when you need its detail)
