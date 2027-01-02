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

## Overview

**Creative North Star: "Alaala 2026 — the year-end memory box."** The site is not a blog, a landing page or a film landing template. It is a box of twelve keepsakes laid out on an ink-violet desk at 11:58 PM on December 31, 2026, with one red thread sewing them together. Each chapter opens on a dateline, a big chapter number, an editorial spread of text and a real taped print (or a designed placeholder for the two unfilled slots), and a physical artifact from the story: a PADULA ticket stub, a message thread, a flower receipt for ₱1,700, a 24/7 call card, a Lei's Resort pool pass, a Dean's Lister certificate, a Cebu boarding pass, a second-anniversary note, a playable Skyrim PowerPoint, a five-case game shelf, and two internship badges from GSIS and DILG.

The experience then narrows to one large cream envelope on the desk. Pressing its centre breaks the berry wax seal, folds the flap open, pulls the untouched LSM letter up and out of the pocket into a full reading sheet, and starts the looping song. At the very bottom of the letter, a berry "Click me" pill burns the sheet from the bottom up with a glowing fire edge and embers, then swaps it for a deep-night panel where a layered SVG rose blooms petal by petal while sunset-petal rain falls behind it. "Read it again" returns to the sealed envelope. The page closes with the original Sunset Cinema finale — the berry heart button breathing over a conic sunset orb, confetti in magenta, marigold, butter and coral.

Emotionally the register is honest, specific and tender, never saccharine. It makes room for the waiting, the silly first attempt, the hard chapters (including Cebu and the anniversary), Karl's accountability for the ways he hurt LJ, the games and ordinary hours, and the slow work of becoming steadier. It avoids romanticising harm or inventing forgiveness.

**Key Characteristics:**
- A single continuous red thread running down the left rail, with numbered circular nodes for chapters 01–12 and a chapter rail on desktop.
- Editorial spreads: tag + title + body + handwritten margin note on one side, a taped print (real photo or designed placeholder) plus designed keepsake artifact on the other, alternating sides.
- The original Sunset palette, carried over unchanged: ink-violet night, violet sky, magenta/berry/coral heat, marigold/butter sunlight, cream and paper for reading.
- Bricolage Grotesque headlines, Courier Prime typewriter labels and stamps, Spectral for reading prose, Caveat for margin notes, rose caption and print captions.
- No blog cards, no rounded glassy panels, no gradient-clipped text, no AI-sounding generic copy.
- Physical paper details: tape, dashes, stamps, barcodes, ticket perforations, receipt zig-zag edges, a wax seal, an envelope that really opens, a letter that really burns.
- Two authored motion moments after the envelope opens: the burn-to-rose transform, and the looping vinyl pill for the song.

## Colors

The approved sunset palette is non-negotiable and carried over from the previous theme. The night desk is ink-violet, not navy. Keepsake colours are aliases onto the sunset hues: `--red` is coral, `--red-deep` is berry-ink `#a30f51`, `--red-bright` is magenta, `--gold` is marigold, `--gold-soft` is butter, `--sky`/`--rose` are blush, `--teal` is violet-bright, `--teal-deep` is violet, `--sticky` is butter.

### Primary
- **Marigold** (`#ffb629`): sunlight and joy — the hero "2026.", accent words in chapter titles, handwritten notes, stamp ink, the bright end of the sun gradient.
- **Butter** (`#ffe27a`): the lightest sun tone — the sticky note, pool pass, hero print tape, the sun's crown, focus outlines.

### Secondary
- **Magenta** (`#ff2e93`): heartbeat accent — seal burst ring, scroll-progress bar, confetti, small wired accents.
- **Berry** (`#c91868`): readable sunset pink for paper — the love button, wax seal midtone, stamp type, chapter-number tags, the real sun at the bottom of the hero.
- **Coral** (`#ff5b47`): the thread itself, the hot horizon stop, the preloader heart, the brand mark.
- **Orange** (`#ff7a2f`): transition band in the sunset gradients only, never small text.
- **Blush** (`#ffc4d8`): soft pink accent on dark surfaces, secondary keepsake tone.
- **Seal ramp** (`#ff8fb3`, `#e0246f`, `#8f0d45`, `#7d0c3f`, `#ff62a8`, `#600834`): wax-seal highlight, midtone, shade and inset ring only — never UI chrome.
- **Gloss** (`#ffffff` at low alpha): top-light sheen and fold-line highlights on paper, envelope and letter sheet only.

### Tertiary
- **Violet** (`#3b16b8`), **Violet-deep** (`#2b0e92`), **Violet-bright** (`#6a3dff`), **Ultramarine** (`#2a0d8a`): the sunset sky in the hero and finale gradients, the envelope lining, placeholder print backgrounds and the conic orb. Atmosphere, not body text.

### Neutral
- **Ink** (`#180a2e`): night desk ground and primary text on paper; **Ink-deep** (`#10061f`) is the fixed header and preloader; **Ink-soft** (`#2a1350`) is the envelope interior and soft dark panels; **Ink-muted** (`#6b4a76`) is muted ink for small paper labels only.
- **Cream** (`#fff4e2`) and **Paper** (`#fffaf1`): light text on the night desk and the physical writing/print surfaces. Warm paper gradient steps are `#f6e1bf`, `#f7e3c3`, `#edcf9f`, `#ebcfa2` — envelope and paper shading only.
- **Shadow** (`#000000` at 0.25–0.9 alpha): only for ink-tinted offset shadows; on the night desk shadows sit under paper objects with a y-offset and blur, never as coloured halos.

### Named Rules
**The Sunset Palette Rule.** Keep the approved sunset theme: ink-violet night, violet sky, magenta/berry/coral heat and marigold/butter sun. Never drift to navy-and-red, gold-and-navy, teal-and-navy, or generic dark-mode blue. Tertiary sky colours stay in the horizon gradients and the finale orb; they are never small type or button fills.

**The Vertical Horizon Rule.** Sunset hues run into each other only as vertical sky gradients (hero, final CTA orb, placeholder prints). Copy sits on the dark desk side of the gradient or on solid paper, never directly on a mid-sky stop without a backing.

**The Paper v. Desk Rule.** On the ink desk, objects are physical paper, tape, stamps and cards with ink-tinted drop shadows. Paper surfaces use warm cream gradients and a few hairline dashed rules, not glassmorphism, neon glows or rounded app cards.

**The Solid Voice Rule.** Headlines are set in one solid colour: cream, ink or marigold. Emphasis comes from colour switches and a berry highlighter stroke behind one word. No gradient-clipped text.

## Typography

**Display Fonts:** Bricolage Grotesque Variable (fallback Segoe UI, sans-serif) — an editorial, slightly quirky grotesque with tight tracking and heavy 700–800 weights. It carries the year, chapter titles, hero headline, keepsake titles, letter sign-off and footer identity. It replaces the old Gloock/Manrope pairing so the site reads as designed editorial print rather than a default template.

**Body Fonts:** Courier Prime (fallback Courier New, monospace) for every dateline, tag, stamp, barcode label, caption metadata, button and footer meta — the typewriter voice of receipts and keepsakes. Spectral (fallback Georgia, serif) for chapter prose, the letter body and the intro/footer note. Caveat Variable (fallback Segoe Script, cursive) for margin notes, captions on prints, the envelope's "my mi amore" and the signature; its descenders need breathing room.

### Hierarchy
- **Year display** (Bricolage 800, `clamp(4.6rem, 20cqw, 9.2rem)` inside the hero print, `clamp(3.2rem, 16vw, 5.2rem)` in the keepsake art): the giant "2026." and keepsake numbers. Line-height 0.8–0.9, tracking -0.05em.
- **Hero title** (Bricolage 700, `clamp(2.05rem, 4.5vw, 3.8rem)`, line-height 1.02, tracking -0.035em): "It started with a smile I couldn't forget." with a berry highlighter block behind the accent word.
- **Headline** (Bricolage 700, `clamp(2rem, 4.6vw, 3.8rem)` letter/finale/extras, `clamp(2rem, 4.4vw, 3.6rem)` chapter titles, `clamp(3.4rem, 8.4vw, 6rem)` letter section title): chapter and section headings; accent words switch to marigold.
- **Body** (Spectral 400, `clamp(1rem, 1.18vw, 1.08rem)`, line-height 1.76; chapter prose at `clamp(1.02rem, 1.35vw, 1.15rem)`): kept between 52–64ch. The letter body uses a 66ch column at `clamp(1rem, 1.3vw, 1.14rem)`, line-height 1.82.
- **Label / meta** (Courier Prime 400, 0.6–0.88rem, tracked uppercase 0.06–0.14em): datelines, chapter tags, envelope postmark, stamps, receipt lines, hints and navigation. The smallest decorative stamp text may go to 0.4rem inside the mobile envelope; functional UI text stays at 0.68rem or above.
- **Hand** (Caveat 600, `clamp(1.45rem, 2.8vw, 2rem)` notes, `clamp(1.4rem, 4.2cqw, 2.15rem)` envelope "my mi amore", `clamp(2.3rem, 5vw, 3.2rem)` signature): margin notes and handwritten captions only — never body copy or buttons.

### Named Rules
**The Typewriter vs. Hand Rule.** Courier Prime carries the official, stamped, dated world (datelines, tickets, envelopes, metadata). Caveat carries only what a person would write by hand in a margin or on a print. They never swap roles.

**The One Accent Rule.** Each chapter title has at most one marigold-accented phrase; each hero or section title has at most one berry/marigold stroke. No rainbow headings.

**The 66-Character Letter Rule.** Long-form letter prose is constrained to a 66ch column; chapter prose to 54–60ch on desktop. No paragraph runs the full width of the page.

## Layout

- **Page rhythm:** one continuous ink-violet desk (`--night #180a2e`) with paper objects. Content is capped at `--max-width: 1440px` with `--page-pad: clamp(1.15rem, 4vw, 4.25rem)`.
- **Hero:** split editorial spread — dateline bar (date left, pulsing 11:58 PM right) over a dashed rule; left column holds hand note, "2026.", headline, intro and index; right column holds a taped 4:5 print at 3.2° over a striped sunset sun and circular postmark; a hand-drawn thread leaves the print and curves down toward chapter 01. Stacked on ≤900px with the print below the title.
- **Timeline:** 12 `<article>` chapters (`#ch-01`…`#ch-12`), each alternating text and media columns on desktop (text left/print right, then flipped, etc.), with a vertical red thread on the left rail and numbered circular nodes; a fixed chapter rail on the right (desktop only). Mobile collapses to a single column with a narrower thread and edge padding.
- **Keepsake collage:** each chapter's media column layers a taped print (slots 02–13, real photo or designed placeholder for 07 and 13) with a designed artifact (ticket, message thread, receipt, call card, pool pass, certificate, boarding pass, note, Skyrim window, game shelf, badges) rotated and offset. Nothing is a generic card grid.
- **Extras:** appears when photos 14+ exist — 15 loose prints taped to the desk before the envelope, each with its own handwritten caption.
- **Envelope:** centered stage with a `min(100%, 44rem)` envelope at a 1.5:1 ratio. Closed state shows postmark, stamp, seal, "For LJ / my mi amore / from Karl — your Dolce, your kap" and "Press the seal to open". Opening expands the stage, pops the seal, folds the flap back on its top edge and lifts a `min(100%, 47rem)` letter sheet out of the pocket (preceded only by a small heart crest); the page then scrolls the sheet under the header and focuses it. Mobile uses `cqw` sizing and a dedicated ≤560px layout so postmark, stamp, seal and address never collide.
- **Letter sheet:** ruled cream paper carrying the 51 verbatim LSM paragraphs in a 66ch Spectral column — first paragraph in large Caveat as the greeting, short one-line beats in italic Spectral, last paragraph set off by a dashed rule as the closing. No added dateline, salutation, signature or P.S. At the very bottom, a dashed rule, the berry flame pill labelled **"Click me"** and the handwritten note "the letter burns. something grows."
- **Burn → rose:** clicking "Click me" sets a registered `--burn` custom property animating 112 → −2 over 1.9s. The sheet's alpha mask wipes upward from the bottom while a jagged glowing fire edge and drifting embers ride the burn line (inherited `--burn`). After ~2s the sheet is replaced by the `min(100%, 52rem)` `.rose-stage` panel: deep-night paper with a conic sunset halo turning behind a layered SVG rose (outer, mid, inner and heart petal rings, plus a centre swirl, stem, thorns and leaves) that unfurls ring by ring, 30 CSS petals raining down behind the content, kicker, title, caption and "Read it again". Focus moves to the sheet during the burn and to the rose when it blooms; "Read it again" returns to the sealed envelope and focuses its trigger.
- **Music pill:** fixed bottom-left paper pill with spinning vinyl disc and Courier label; hidden until the first envelope open, then "Pause our song" / "Play our song" (`aria-pressed`). If autoplay is blocked it shows "Play our song" with a gold pulse ring and a polite live-region hint.
- **Finale:** centered title, sub, heart button over the breathing conic orb with two dashed rings, live-region note and dated status line. Footer follows on ink-deep with identity, note, "still being written", replay and meta.
- **Breakpoints:** 1100px (hero/timeline trim), 900px (hero stack, chapter stack, rail hidden), 760px (footer meta alignment), 560px (phone header/nav trim, envelope layout and rose-rain fall height).

## Elevation & Depth

Physical paper depth on a dark desk: prints and keepsakes use y-offset ink-tinted drop shadows (`0 26px 48px -22px rgba(0,0,0,.8)` plus a tight contact shadow), the envelope uses `0 48px 80px -36px rgba(0,0,0,.85)`, and the letter sheet lifts with `0 48px 84px -36px rgba(0,0,0,.88)`. Shadows always carry an offset and soft blur. The seal uses inset highlight/shade to look embossed. Light effects are the hero's striped sun, the radial sun glow behind it, the finale's rotating conic orb, and the brief fire glow/embers on the burning letter edge (the only non-amber light, allowed inside the burn animation); they sit behind content or belong to the burn itself, never as static halos on controls. Fixed chrome (header, scroll progress, grain) floats above with a solid ink-deep background when stuck.

## Shapes

Paper is almost square: prints, envelope and letter sheet use 3–4px radii so they read as cut paper, and envelope flap/edges use clip-path geometry rather than rounded corners. Pills (`999px`) are reserved for compact controls (scroll cue, replay, fold-it-back, music pill). Circles are reserved for the brand mark, chapter nodes, wax seal, postmark, countdown dot and Love button. Tape uses torn-edge clip-path polygons. No large pill cards or big-radius containers.

## Components

- **Taped print (`PhotoCard`):** paper frame with 0.62rem padding, 4:5 window, Caveat caption below, torn tape crossing the top edge. The window shows either the real photo or `StoryPhoto`'s designed fallback: slot number, heart doodle, label and "a print waiting for us".
- **Keepsake artifact (`KeepsakeArt`):** hand-authored SVG/CSS pieces in the sunset palette — PADULA ticket, message bubbles, bouquet and receipt, call card, pool pass, Dean's Lister certificate, Cebu boarding pass (with a `NO EXCUSES` stamp), anniversary note, playable Skyrim PowerPoint window, a five-case paper game shelf (berry, forest green, violet, coral, gold) beside the real Wuthering Waves date photo, and GSIS/DILG badges. Each has a clear visual tie to its chapter and no stock imagery or fabricated screenshots.
- **Chapter node / thread:** circular ink node with coral ring at the left of each chapter; the continuous thread is an SVG draw-in on scroll, with a small branch to the media collage.
- **Envelope:** cream paper front with a V mouth, violet check-lined interior, striped lining in the flap back, berry wax seal with K ♥ L, dashed-outline postage stamp in the sunset colours, rotated postmark and hand-lettered "my mi amore". Pressing anywhere on the envelope (or keyboard Enter/Space on its button) triggers the sequence; reduced motion skips the fold and lifts the letter with no scroll animation.
- **Letter sheet:** cream ruled-paper sheet with fold lines, a small heart divider crest, the verbatim LSM paragraphs (Caveat greeting, Spectral body, italic short beats, closing paragraph with dashed rule) and the "Click me" burn zone. It deliberately has no added letterhead, salutation, sign-off, signature or P.S.
- **Burn → rose:** the sheet burns away under an upward mask with a fire edge and embers; the rose stage replaces it with a layered SVG bloom, turning sunset halo, falling petal rain, pet-names caption and the "Read it again" outlined pill. Reduced motion skips the fire, rain, sway and halo spin and shows the rose at rest.
- **Music pill:** paper pill with vinyl disc, label toggle and pause/music icon; appears only after the first envelope open, with a gold ring pulse when a tap is needed to start.
- **Love button:** berry radial-gradient heart button with pulsing rings, beating cream heart and Courier label; on press, confetti in magenta, marigold, butter, coral, violet, blush and berry, and a rotating note in a polite live region.
- **Buttons/links:** mono typewriter labels; envelope-close, "Read it again" and footer replay are outlined pills that invert to paper on hover; the berry "Click me" pill is the one filled paper-button accent; focus-visible is always a 3px marigold outline.

## Do's and Don'ts

### Do
- Keep the site feeling like a memory box on a desk: paper, tape, thread, stamps, receipts, printed artifacts and one real envelope.
- Keep the sunset palette exactly as approved, and keep the hero striped sun and finale conic orb as the two big light events.
- Write in Karl's specific first-person voice with the real names, dates, places and amounts from the story file.
- Handle the hard chapters truthfully and non-graphically: name the harm, take responsibility, state the boundary/learning commitment, and avoid claiming forgiveness or healing that is not Karl's to claim. Cebu (chapter 08) must keep its plain admission of hitting, punching and kicking, the near-breakup, LJ returning a day later, the apology, the promise and the lasting regret.
- Keep the envelope as the only way the letter is revealed, with the seal → flap → letter sequence working on desktop, mobile, keyboard and reduced motion, and keep the letter's 51 LSM paragraphs verbatim with no added letterhead, salutation, sign-off or P.S.
- Keep the burn → rose arc ("Click me" → fire wipe → blooming rose with petal rain → "Read it again") working via buttons, focus moves, a live burn status and a reduced-motion path.
- Let designed placeholders stay beautiful for unfilled slots (07, 13) while real photos (slots 01–12, 14–28) stay in `public/photos/`; never fabricate or stock fake photos.

### Don't
- Don't return to a blog layout, a generic hero with "A whole year, one favorite person", glass cards, sidebars, author cards or template pill stacks.
- Don't drift the palette to navy/red/gold/teal or add new accent hues outside the sunset family.
- Don't use gradient-clipped text, coloured halo glows, rounded app containers, emoji as icons or generic AI phrasing ("unforgettable journey", "cherished moments").
- Don't let the mobile envelope clip the stamp, postmark or "my mi amore / from Karl" lines, and don't let the fixed header cover the top of the opened letter.
- Don't invent photos, forgiveness, official relationship labels or milestones not present in `src/data/story.ts`.
- Don't add another competing showpiece beyond the envelope opening, the burn → rose transform and the music-pill unlock; everything else stays restrained.

### Documented Intentional Exceptions
- The spring easing `cubic-bezier(0.34, 1.56, 0.64, 1)` is used only on tactile paper/seal/button pops (flag: bounce-easing).
- Keepsake artifacts use many fluid `clamp()` sizes in container-query units (`cqw`) so each print/artifact scales as one designed composition; the endpoint values live in the stylesheet and are intentionally not collapsed into a single type ramp.
- Pure black at varying alpha is used only for ink-tinted drop shadows under paper on the dark desk.
