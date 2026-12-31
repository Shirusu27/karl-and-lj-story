---
name: Karl & LJ — Sunset Cinema
description: A golden-hour 2026 love story told as a scrollable film.
colors:
  ink: "#180a2e"
  ink-deep: "#10061f"
  ink-soft: "#2a1350"
  violet: "#3b16b8"
  violet-deep: "#2b0e92"
  violet-bright: "#6a3dff"
  ultramarine: "#2a0d8a"
  magenta: "#ff2e93"
  berry: "#c91868"
  coral: "#ff5b47"
  orange: "#ff7a2f"
  marigold: "#ffb629"
  butter: "#ffe27a"
  cream: "#fff4e2"
  paper: "#fffaf1"
  blush: "#ffc4d8"
typography:
  display:
    fontFamily: "Gloock, Times New Roman, serif"
    fontSize: "clamp(5.2rem, 12.4vw, 11.25rem)"
    fontWeight: 400
    lineHeight: 0.8
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Gloock, Times New Roman, serif"
    fontSize: "clamp(2.9rem, 5.6vw, 5.6rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  sans:
    fontFamily: "Manrope Variable, Manrope, Segoe UI, sans-serif"
    fontSize: "clamp(0.98rem, 1.1vw, 1.06rem)"
    fontWeight: 500
    lineHeight: 1.78
  serif:
    fontFamily: "Spectral, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.02rem, 1.15vw, 1.12rem)"
    fontWeight: 400
    lineHeight: 1.86
  hand:
    fontFamily: "Caveat Variable, Caveat, Segoe Script, cursive"
    fontSize: "clamp(1.7rem, 2.6vw, 2.2rem)"
    fontWeight: 600
    lineHeight: 1
  label:
    fontFamily: "Manrope Variable, Manrope, Segoe UI, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: "0.15em"
rounded:
  pill: "999px"
  arch: "999px 999px 26px 26px"
  frame: "10px"
  card: "22px"
  sheet: "8px"
  polaroid: "3px"
spacing:
  page-pad: "clamp(1.25rem, 4vw, 4.25rem)"
  section-y: "clamp(5.5rem, 13vh, 9.5rem)"
  hero-pad-top: "clamp(6.2rem, 12vh, 7.6rem)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    padding: "0.95rem 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.ink-deep}"
    textColor: "{colors.cream}"
  header-cta:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.68rem 1.05rem 0.68rem 1.2rem"
  header-cta-hover:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
  ribbon:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.ink}"
    padding: "0.72rem 58px"
  reason-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "clamp(1.5rem, 3vw, 2.5rem)"
  love-button:
    backgroundColor: "{colors.berry}"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    size: "clamp(156px, 16vw, 190px)"
---

# Design System: Karl & LJ — Sunset Cinema

## Overview

**Creative North Star: "Sunset Cinema."** The site is a golden-hour love story shot on 35mm and screened at a drive-in: a year-in-us film that opens with a film-leader countdown, moves through a sunset-gradient title card, a dark projection-room manifesto, a pinned reel on cream paper, a marigold card deck, a warm paper letter, and a confetti finale in the dark.

The world works in two materials. **Projection** is the dark ink sky lit by a flat sun disc, marigold type, a lone pink heart and the magenta-orb finale. **Paper** is the cream and marigold daylight of the reel, the reason cards and the letter, where sheets are taped down, photographs are polaroids and shadows are hard ink offset blocks. Transitions between the two are marked by thin ruled ribbons in butter and coral, not by endless tickers or glows.

Emotionally the register is sincere, warm and a little playful: the copy sounds like Karl, the typography sounds like a love letter, and the motion behaves like a film edit. Technology showpieces are limited to four moments — the film-leader preloader, the kinetic hero title, the pinned horizontal reel and the confetti heart — so each one lands.

**Key Characteristics:**
- Vertically banded sections that alternate dark projection and cream/marigold paper.
- Gloock display type with single-colour emphasis words; Spectral for reading; Caveat only in the margins.
- Flat sun discs, arches, taped polaroids and hard-ink paper stacks instead of glassy cards and soft glows.
- Sunset palette used in bands and solid fields; no gradient-clipped text, no chromatic halo shadows.
- Film pacing: a few loud, deliberate motion moments with calm, readable sections between them.

## Colors

A golden-hour spectrum between deep ink violet and warm butter cream: violet and blue hold the sky, magenta and coral carry the heartbeat, marigold and butter carry the sunlight, and ink/cream/paper carry every word.

### Primary
- **Marigold** (`#ffb629`): sunlight and joy; emphasis words in dark sections, the reasons section field, highlight text on paper, sun discs and the love button's halo ring.
- **Butter** (`#ffe27a`): the lightest sun tone; ribbons (hero, word strip, footer), focus outlines, "LJ" display type, minor stars, active doodle ink.

### Secondary
- **Magenta** (`#ff2e93`): the heartbeat accent; brand heart, scroll progress start, love pulse rings, small dot accents, ::selection is marigold not magenta.
- **Berry** (`#c91868`): readable pink for paper; italic accent words, handwritten margin notes, reel frame labels, letter signature, primary highlight text, the love button's midtone.
- **Coral** (`#ff5b47`): sunset warmth; the accent line in "in every single one.", the word ribbon, footer "us.", and the hot end of gradients.
- **Orange** (`#ff7a2f`): the lowest sunset band; used inside vertical sky gradients and the sun-disc gradient, never for small text.
- **Blush** (`#ffc4d8`): soft paper accent; the back ghost card of the reasons deck, tape on the letter photo, a sparkle in the finale.

### Tertiary
- **Violet** (`#3b16b8`), **Violet-deep** (`#2b0e92`), **Ultramarine** (`#2a0d8a`), **Violet-bright** (`#6a3dff`): sky stops for the hero horizon, placeholder illustrations and the breathing orb behind the finale. They are atmosphere, never small type or button fills.

### Neutral
- **Ink** (`#180a2e`): primary dark ground and body text on light surfaces; `--ink-deep` (`#10061f`) is the flattest dark for header chrome, preloader and footer; `--ink-soft` (`#2a1350`) is the dark backing inside empty photo windows.
- **Cream** (`#fff4e2`): primary light text on dark, header CTA fill and light gradient start; `--paper` (`#fffaf1`) is the daylight writing surface for the film section, reason cards and the letter sheet.

### Named Rules
**The Vertical Horizon Rule.** Purple, magenta, coral and marigold may only run into each other as a vertical "sky" gradient (hero, placeholder illustrations, letter background washes). Across a section the palette moves in solid bands. Copy never sits on a mid-sky gradient stop without a solid pill behind it.

**The Solid Voice Rule.** Headlines and labels are set in one solid colour — cream, ink, marigold, coral or berry. Gradient-clipped text is not used; emphasis comes from colour switches and highlighter blocks instead.

**The Paper v. Projection Rule.** On ink surfaces (preloader, manifesto, finale, footer) lighting is flat or a single sun disc; on cream and marigold paper (film, reasons, letter) depth comes from hard ink offsets and tape. Coloured glow shadows and decorative radial spotlights behind copy are not part of the system.

## Typography

**Display Fonts:** Gloock (fallback Times New Roman, serif) — a high-contrast, slightly poster-ish serif that carries every headline, the giant "Karl & LJ" wordmark, ribbon lettering and reason card text. It is always roman (weight 400) with tight tracking.

**Body Fonts:** Manrope Variable (fallback Segoe UI, sans-serif) for UI, labels, eyebrows, captions and supporting prose. Spectral (fallback Georgia, serif) for the love letter and reel captions; its italic is reserved for single accent words in section headings, captions and the letter sign-off. Caveat Variable (fallback Segoe Script, cursive) for handwritten margin notes ("read this one slowly", "yes, I really did this ♥", the signature) only.

### Hierarchy
- **Display** (Gloock, 400, `clamp(5.2rem, 12.4vw, 11.25rem)`, line-height 0.8, tracking -0.035em): the hero wordmark only, with "&" at 0.6em in coral and "LJ" in butter.
- **Headline** (Gloock, 400, `clamp(2.9rem, 5.6vw, 5.6rem)`, line-height 0.95, tracking -0.03em): section titles ("Our year, on film.", "A pocketful of little reasons I love you.", "A letter for you.", "You're my favorite part of 2026."). Accent words switch to Spectral italic in berry or coral, or to a butter highlighter, or to marigold.
- **Title** (Gloock, 400, `clamp(2.4rem, 5.2vw, 5.3rem)`, line-height 0.99, tracking -0.028em): manifesto questions, reason-card quotes (`clamp(1.5rem, 2.65vw, 2.28rem)`, line-height 1.24, tracking -0.016em) and finale notes (`clamp(1.3rem, 2.25vw, 1.95rem)`).
- **Body** (Spectral 400, `clamp(1.02rem, 1.15vw, 1.12rem)`, line-height 1.86; Manrope 500, `clamp(0.98rem, 1.1vw, 1.06rem)`, line-height 1.78): the letter uses a 35.5rem (~76 character) measure with a berry drop cap and highlighter marks; supporting sans prose is capped at 30–34rem.
- **Label** (Manrope 800, 0.7–0.86rem, tracking 0.11–0.18em, uppercase, line-height 1.2–1.5): section eyebrows, reel labels, buttons, stamps, footer meta. Nothing functional is set below 0.7rem (11.2px).
- **Hand** (Caveat 600, `clamp(1.5rem, 2.6vw, 2.2rem)`, line-height 1): margin notes, tape captions, sign-off "Karl Angelo Medina" and the finale prompt.

### Named Rules
**The One Italic Accent Rule.** Spectral italic appears as at most one word per heading — "you.", "us.", "little reasons" is set in Gloock on a paper highlight — and as the voice of the letter signature. It never carries a full headline sentence.

**The Handwriting Is Marginalia Rule.** Caveat is only used for notes a person would write by hand in a margin or on tape. Buttons, body copy, labels and navigation never use it.

**The 70-Character Letter Rule.** Long-form prose in the letter is constrained to a 35.5rem column (≈ 76 characters at the largest size). No paragraph is allowed to run the full width of its paper sheet.

## Layout

- **Page rhythm:** full-bleed colour bands stack edge to edge; content inside each band is capped at `--max-width` 1440px with a `--page-pad` gutter of `clamp(1.25rem, 4vw, 4.25rem)` (20px on a 390px phone, ~58px at 1440px).
- **Section spacing:** vertical padding uses `clamp(5.5rem, 13vh, 9.5rem)` (hero, letter, reasons, finale) with tighter mobile values (e.g. 5rem top on letter/reasons at ≤560px). More space sits above a heading than below it.
- **Hero (desktop ≥901px):** two columns — copy at left with the 11.25rem wordmark, sun/arch visual at right; the ribbon sits absolutely along the bottom edge. On ≤900px the visual sits below the copy and the title grows to `clamp(4.5rem, 23.5vw, 7.2rem)` on phones.
- **Manifesto:** 20ch quote block, then a 1.12fr / 0.78fr two-column lower row collapsing to one column at ≤900px. The coral word ribbon spans 100vw and is rotated -1.1deg.
- **Film reel:** on desktop the section becomes pinned: the sticky stage is 100svh tall and the track translates horizontally as the page scrolls. Below 901px or with reduced motion the stage un-pins and the track becomes a snap-scrolling swipe rail (76vw frames, max 342px).
- **Reasons:** 1.02fr / 0.98fr split, deck width `min(100%, 450px)` with a 1:0.95 aspect ratio, stacking to one column at ≤980px and `min(88%, 360px)` at ≤560px.
- **Letter:** heading row is 1.08fr / 0.92fr with a hand-drawn arrow note, collapsing at ≤900px; the sheet is max 900px wide and the letter column 35.5rem, centered. On ≤640px the polaroid un-floats and centers above the salutation.
- **Finale & footer:** centered 1080px column with the heart button over a breathing orb; footer title scales to `clamp(4.6rem, 14.5vw, 13rem)` and to `clamp(4.2rem, 22vw, 7.4rem)` on phones.
- **Breakpoints in use:** 1100px (hero title trim), 980px (reasons split), 900px (hero stack, letter head, film un-pin, nav hidden), 640px (letter mobile), 560px (phone typography and spacing), 380px (header CTA collapses to icon). Short desktop viewports (≤820px tall) trim film and hero scale.

## Elevation & Depth

Depth is physical and intentional rather than glossy. Dark "projection" surfaces are flat or layered with faint hairline rings. Light "paper" surfaces lift with soft ink-tinted ambient shadows on photographs and sheets, and with hard un-blurred ink offsets on the reasons deck and its highlight. No coloured glow halos are used around controls.

**Shadow Vocabulary**
- **Hero arch** — `0 42px 90px rgba(7, 2, 20, 0.6)`: cream arch frame floating over the sunset horizon.
- **Polaroid** — `0 18px 34px -10px rgba(24, 10, 46, 0.32), 0 3px 8px rgba(24, 10, 46, 0.1)`: taped letter polaroid on paper.
- **Film frame** — `0 26px 48px -16px rgba(24, 10, 46, 0.42), 0 6px 14px rgba(24, 10, 46, 0.14)`: each reel frame on cream; deepens on hover.
- **Letter sheet** — `0 48px 90px -34px rgba(24, 10, 46, 0.38), 0 14px 28px -14px rgba(24, 10, 46, 0.16), 0 0 0 10px rgba(255, 250, 241, 0.45)`: the full sheet resting on the letter background.
- **Print stack** — `9px 10px 0 var(--ink)` (`6px 7px` on phones): the reason card and its ghost cards; the highlighted phrase uses `0.085em 0.1em 0 var(--ink)`.
- **Ink button** — `0 10px 24px rgba(24, 10, 46, 0.28)` (hover `0 16px 30px rgba(24, 10, 46, 0.3)`).
- **Love button** — `0 28px 52px rgba(5, 2, 14, 0.58), 0 10px 18px rgba(5, 2, 14, 0.36)` plus inset cream top highlight and plum bottom shade.

### Named Rules
**The Hard Offset Is Only For Paper Rule.** Zero-blur ink offsets (`9px 10px 0`) are reserved for the reasons deck and the highlighted phrase inside its heading — the scrapbook beats. Photographs, sheets and buttons always use blurred, ink-tinted shadows with an offset.

**The No Chromatic Halo Rule.** Pink, butter or violet blurred shadows behind buttons, text or cards are not added. Light is drawn as a flat sun disc, a crisp pulse ring or the single breathing orb behind the finale heart — never as a halo around a control.

## Shapes

- **Pills** (`999px`): every button, CTA, nav container, scroll cue, music pill, frame number and stamp.
- **Arches**: the hero's main photo window is a full arch (`999px 999px 26px 26px`, inner image radius `999px 999px 40px 40px`, decorative back arch `19px`), a nod to drive-in screens and chapel windows.
- **Polaroids**: 3px radius, 8px paper padding, 1px hairline border, rotated ±2.4–2.8°, with a strip of translucent tape (`clip-path` torn ends) overlapping the top edge.
- **Reel frames**: 10px radius windows at a 4:4.92 aspect ratio (4:4.85 in swipe mode), each tilted a couple of degrees around a staggered `--lift`.
- **Reason cards**: 22px radius (18px on phones), 2px ink outline, ruled notebook lines every 2.1rem on paper, plus two rotated ghost cards behind (blush and cream).
- **Letter sheet**: 8px radius sheet (6px on phones) with a clipped yellow tape strip centered over the top edge; the P.S. is separated by a 1px dashed ink rule.
- **Icons:** inline 1.5–2px stroked SVG (heart, sparkle, burst, play, arrow); filled heart for brand and love moments. No icon font or emoji-as-icon in the UI.

## Components

**Buttons** — Pill-shaped Manrope 800 labels with a 0.65rem gap to an 18px icon. Primary **Ink Button** (`.btn.btn--ink`): ink fill, cream text, `0.95rem 1.5rem` padding, ink-tinted shadow; hover lifts `-3px` and rotates `-1.2deg`, active returns to `scale(0.97)`. **Cream CTA** (`.header-cta`): cream fill, ink text, `0.68rem 1.05rem 0.68rem 1.2rem` padding; hover turns butter and nudges the arrow 4px. **Hero CTA** (`.hero__cta`): cream fill, ink text with a magenta circular play chip. Focus shows the global 3px butter outline at 4px offset.

**Chips** — Small uppercase Manrope 800 pills used as stamps and labels, never as fake buttons. Reel frame numbers are paper-filled `0.72rem` pills in the top-left of each frame; the reason card stamp is a dashed-berry pill reading "♥ K & LJ" at `0.7rem` rotated 5deg; hero lead and scroll cue are plain tracked text (the scroll cue sits in a dark translucent pill for contrast).

**Cards** — The **Reason Card** is the signature paper object: ruled paper, 2px ink outline, print-stack shadow, an oversized opening quote in marigold at 55% opacity, a rotating stack of ghost cards, and AnimatePresence swapping the active card on "Another reason". The footer row reads "REASON 01" and "01 / 08" in `0.7rem` ink at 80%. Dots below act as progress and direct navigation (18×30px hit area, active 34px pill bar, `aria-pressed`). The **Letter Sheet** is the reading card: taped paper with a floating polaroid and a centered 35.5rem letter column; paragraph reveals are gentle fades of 22px, once.

**Inputs** — None. The site has no forms, search or authentication.

**Navigation** — Fixed header: Gloock "K ♥ L" brand, a frosted ink pill holding four anchor links (Our year, On film, Little things, The letter), and the cream "Read my letter" CTA. At rest the header is transparent over the hero; once scrolled (`.is-stuck`) it gains a `rgba(16, 6, 31, 0.72)` backdrop with 18px blur and a hairline bottom border. Under 900px the link pill is hidden and only brand + CTA remain. The 4px gradient scroll-progress bar lives at the very top; a butter-outlined skip link appears on first Tab.

**Ribbons** — Static ruled strips, not marquees: butter strips at the bottom of the hero and top of the footer, a coral strip between manifesto and film rotated -1.1deg. Items are Gloock at `clamp(1rem, 1.55vw, 1.32rem)` (coral strip `clamp(1.55rem, 2.85vw, 2.65rem)`), separated by small sparkle/burst glyphs in berry or cream, centered and wrapped on narrow screens. They carry `aria-hidden="true"` because the words are decorative echoes of the story.

**Signature components**
- **Film-leader preloader** — Full-screen ink-deep title card with spinning dashed ring, conic sweep ring, live countdown (3-2-1) and "Skip intro" button; click anywhere to skip; auto-dismisses after roughly 2.8s; absent under reduced motion.
- **Hero arch + polaroid** — Cream arched photo frame on a flat sun disc with ribbon tag, a circular rotating "KARL LOVES LJ • 2026" badge, a taped polaroid overlapping its lower-right corner, and a butter ribbon along the bottom.
- **Pinned film reel** — Cream section with title, intro, hint and horizontally translating track of tilted frames with italic Spectral captions ("FRAME 01 — where the year began"); swipe rail on touch and reduced motion; progress hairline at the bottom of the sticky stage.
- **Love button** — Deep-pink radial button with a cream heart, "PRESS THE HEART" label, two expanding pulse rings and a heartbeat icon animation. Each press fires `canvas-confetti` in the sunset palette and cycles the finale notes in Gloock, swapping the handwritten prompt for the first note; an `aria-live` hint invites pressing again.
- **Music pill** — Renders only when `public/music/` contains a song; fixed bottom-left frosted ink pill with spinning disc and "Play our song" label. Never autoplays.
- **Story placeholder** — When a numbered photo slot is empty, a designed 4-color sunset illustration fills it: flat sun disc, dark layered hills, sparkles, slot badge ("PHOTO 01"), "our favorite photo goes here" and the expected path (e.g. `public/photos/01.jpg`). It is labelled as a placeholder for assistive tech and is replaced by the real `<img>` as soon as a file exists.

## Do's and Don'ts

### Do:
- **Do** keep section fields as solid bands (ink, ink-deep, cream, paper, marigold) and let gradients describe only skies inside photos, the hero horizon, or soft cream paper washes.
- **Do** use Gloock 400 at line-height 0.8–1.24 with tracking between -0.016em and -0.035em for every headline, and keep emphasis to a single colour switch or highlighter block.
- **Do** keep functional text at or above `0.7rem` (11.2px) and body contrast at WCAG AA or better — e.g. paper footer labels use `rgba(24, 10, 46, 0.8)`, hint text on ink uses `rgba(255, 244, 226, 0.74)`.
- **Do** preserve the 35.5rem letter measure, 20ch/17ch quote measure and 30–34rem supporting prose caps.
- **Do** keep every interaction keyboard-reachable with the 3px butter focus outline, and provide the reduced-motion path: no preloader, no Lenis, no pinning, no marquee or looping icon animations, opacity-only reveals.
- **Do** leave photo slots empty when no real photo exists — the designed placeholder is the intended state, never a broken image or a stock photo.
- **Do** keep the hard `9px 10px 0` ink offset only on the reasons deck and its highlight, and soft ink-tinted shadows on photos, sheets and buttons.

### Don't:
- **Don't** add gradient-clipped text (`background-clip: text`) or glow shadows (`0 0` chromatic box/text-shadows) to headings, buttons or controls.
- **Don't** drop radial spotlight glows behind copy or use frosted glass cards as section containers; the only frosted surfaces are the header pill, scroll cue and music pill.
- **Don't** reintroduce auto-scrolling marquees, bouncing loops or parallax on top of the existing four showpieces (preloader, hero, pinned reel, finale heart).
- **Don't** use Caveat for anything other than handwritten margin notes and the signature, or Spectral italic for more than one accent word per heading.
- **Don't** set type below 0.7rem for functional copy, or place cream body text directly on the mid-sky magenta/orange gradient without the dark cue pill.
- **Don't** invent dates, milestones, memories or photos in `src/data/story.ts`; keep Karl's copy in first person and his own details editable in one place.
- **Don't** hard-code photo paths in components — photo roles come from `src/generated/media.json` (written by `scripts/sync-media.mjs` from `public/photos/`).
