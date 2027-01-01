# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Vite 7 + React 19 + TypeScript static site deployed on Vercel with Vercel Web Analytics; self-hosted fonts, Framer Motion, Lenis and canvas-confetti. Rebuilds automatically when photos are added to the repository and pushed to `main`.

## Users

- **Primary viewer:** LJ Caballero — Karl Angelo Medina's person, in a two-year mutual understanding (not officially girlfriend and boyfriend). She opens a personal link alone on her phone or laptop, around the end of 2026, expecting something honest and personal rather than a product.
- **Creator:** Karl Angelo Medina — adds their photos, edits captions and the letter, and shares the live URL. Karl explicitly rejected the first "Sunset Cinema" build as looking AI-generated, like a blog template; the redesign must not regress into that.

## Product Purpose

A digital year-end keepsake that retells Karl and LJ's real story as a memory box on a desk: eleven keepsakes on one thread, one sealed envelope holding a letter, and the kept heart-button finale. It should make LJ feel deeply seen and leave Karl proud to send it. Success is an emotional, truthful reaction — not a conversion.

## Positioning

Not a greeting-card template, blog, or generic couple site: a bespoke editorial memory box built from Karl's own words and the real milestones he supplied, where every image slot has a designed role and the letter is revealed only by physically opening a large envelope.

## Operating Context

- Shared as a public Vercel URL over messaging, viewed mostly on a phone with a desktop layout that rewards a larger screen.
- Photos are dropped into `public/photos/` and picked up automatically on the next local run or Vercel deploy.
- All copy lives in `src/data/story.ts`; photo roles are fixed by number in `scripts/sync-media.mjs`.
- Site is around the end of 2026: dateline December 31, 2026, 11:58 PM.

## Capabilities and Constraints

- Single-page experience: preloader, editorial hero ("2026. It started with a smile I couldn't forget."), 11-chapter memory timeline on a continuous thread, optional extra keepsakes (photos 13+), large animated envelope + letter, heart-button finale, footer, optional music pill, desktop chapter rail.
- Timeline chapters carry authored keepsake art: PADULA ticket, Nov 1 message thread, Rotonda flower receipt, 24/7 call card, Lei's Resort pool pass, Dean's Lister certificate, Cebu boarding pass, second-anniversary note, a playable four-slide Skyrim PowerPoint window, and GSIS/DILG internship badges, alongside taped print placeholders or real photos.
- Envelope: clicking its centre (or the keyboard-focusable button) pops the wax seal, folds the flap open and pulls the letter up out of the pocket into a focused reading sheet; "Fold it back" closes and returns to the envelope. Works with keyboard and `prefers-reduced-motion`.
- Heart-button finale is kept as-is in behaviour: berry button, pulsing rings, confetti and rotating notes in a polite live region.
- Automatic photo manifest: 01 cover print, 02–12 chapters 01–11, 13+ extras. Missing images fall back to designed numbered prints rather than broken images. No real photos or audio are included.
- Must keep the approved original Sunset palette and sunset/sunrise motifs (hero striped sun, finale conic orb) — explicitly not changed by the redesign.
- No backend, database, forms, or private data. Theme-color is `#180a2e`; Vercel Web Analytics is enabled.

## Brand Commitments

- Names: Karl Angelo Medina and LJ Caballero. "Karl" and "LJ" in expressive copy; full names in letter signature and footer. Do not label them girlfriend/boyfriend or claim official status; the story is a "mutual understanding" of two years and one month, still growing.
- Year: 2026 (reflections gathered at year's end, spanning more than a calendar year).
- Pet names: she calls him "love"; he calls her "mi amore", sometimes "ame".
- Voice: warm, specific, honest, occasionally self-deprecating and playful; never corporate, generic-AI, or overly online.
- Hard chapters: Karl's admissions of verbal and physical harm (including Dapitan, his birthday, kicking, nearly strangling) and his stated responsibility and boundary/self-care commitment are part of the story supplied for the site. They must be stated truthfully and non-graphically, with no excuse-making, no romanticising of LJ staying, and no invented forgiveness, healing or reconciliation claims.
- Visual ambition: editorial memory-box craft, not template polish. Keep the sunset palette; replace Gloock/Manrope's blog-like feel with Bricolage Grotesque, Courier Prime, Spectral and Caveat.

## Evidence on Hand

- Supplied story: first-year SCC, her smile, nearly two years of waiting while she was with her ex, the onstage hand incident, PADULA first attempt, Nov 1 TikTok confession, Rotonda first date and first flowers (~₱1,700), 24/7 video calls, Lei's Resort pool hugs from behind, helping her become a Dean's Lister, Karl's exhaustion and loss of identity, a first separation, the Cebu misunderstanding and reconciliation, second anniversary (two years, not officially together), the Skyrim Special + Anniversary Edition PowerPoint, Dec 31 2026 internships (Karl at GSIS, LJ at DILG), two years and one month of mutual understanding, still growing.
- No photographs supplied yet; `public/photos/` is the designated drop folder. No audio supplied; `public/music/` is optional.
- No custom domain; the project uses its free `*.vercel.app` URL.

## Product Principles

1. **Truth first.** Every line must be recognisably Karl's real story; hard parts are named plainly and accountability is never softened into romance.
2. **Memory box, not blog.** Thread, paper, stamps, receipts, keepsakes and one real envelope — never card grids, hero template copy or blog chrome.
3. **Keep the sunset.** The approved palette, hero sun and finale orb stay; the redesign works inside them.
4. **The envelope is the door.** The letter is revealed by opening the envelope with a strong, legible animation that works everywhere, including reduced motion.
5. **Easy to keep alive.** Adding a photo is dropping a file into `public/photos/` and pushing.

## Accessibility & Inclusion

- Keyboard-operable controls with visible 3px marigold focus states; semantic headings and landmarks; skip link; the envelope trigger and close control are real buttons.
- Complete `prefers-reduced-motion` path: no preloader wait, no smooth-scroll hijack, no flap fold animation, no looping pulses/orb and no confetti; the letter still opens and receives focus.
- Alt text for photographs (editable in `story.ts`), with designed fallbacks labelled for assistive tech.
- WCAG AA contrast targets for text on every colour field; body copy uses real text, not images.
- Polite live regions for the finale notes; the chapter rail links are labelled; no horizontal overflow at 390px or 1440px.

## Explicit-brief assumptions

- The site is public on a free Vercel URL and the repository is public so the Vercel Git connection works.
- The primary audience is LJ; Karl is the editor/owner.
- English is the language of the site.
- The story details supplied by Karl are accurate as written; copy should not add new events. The onstage hand incident and first separation are referenced only in the general terms supplied, without inventing new specifics.
