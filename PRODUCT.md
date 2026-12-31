# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Vite + React + TypeScript static site, deployed on Vercel with Vercel Web Analytics; chosen for a fast, animation-rich single-page experience that rebuilds automatically when photos are added to the repository.

## Users

- **Primary viewer:** LJ Caballero — Karl Angelo Medina's girlfriend — opening a personal link on her phone or laptop, probably alone, expecting a sweet surprise rather than a product.
- **Creator:** Karl Angelo Medina — adding their photos, personalising captions and the letter, and sharing the live URL.

## Product Purpose

A digital keepsake that tells the story of Karl and LJ's 2026 together as a cinematic, scrollable love letter. It should make LJ feel deeply seen, celebrated, and loved, and make Karl proud to send it. Success is an emotional reaction, not a conversion.

## Positioning

Not a generic greeting-card template or a couple's blog: a bespoke, interactive 2026 "film" built around Karl's own words and their real photographs, with each photo taking a designed role in the story as it is added.

## Operating Context

- Shared as a public Vercel URL over messaging.
- Viewed mostly on a phone, with a desktop experience that rewards a larger screen.
- Photos are dropped into one folder in the repository and picked up automatically on the next local run or Vercel deploy.
- Copy, captions, and reasons live in one editable story data file.

## Capabilities and Constraints

- Single-page experience: film-style opening, hero, year manifesto, horizontally scrolling photo reel, interactive "little reasons" deck, long love letter, confetti finale, footer.
- Automatic photo manifest: up to 12 numbered slots (01–12) with sensible roles; extra images extend the reel; missing images fall back to intentional editorial placeholders rather than broken images.
- Optional custom details: captions, letter, reasons, and dates are editable in `src/data/story.ts` without touching layout code.
- Must respect `prefers-reduced-motion`, work from keyboard, keep body copy readable, and avoid hiding content when effects are unavailable.
- No backend, database, forms, or private data. No factual claims about the relationship (dates, milestones, length of time together) are invented; the copy is written in Karl's first-person voice and should be personalised before sharing.

## Brand Commitments

- Names: Karl Angelo Medina and LJ Caballero. Use "Karl" and "LJ" in the expressive copy; full names in the letter signature and footer.
- Year: 2026.
- Voice: warm, sincere, a little playful, deeply romantic; never corporate, ironic, or overly online.
- Experience ambition: flashy, modern, impressive animation and art direction. This is a gift, so the craft should feel abundant and cinematic rather than restrained or utilitarian.

## Evidence on Hand

- No photographs supplied yet. `public/photos/` is the designated drop folder.
- No specific shared memories, dates, inside jokes, or relationship milestones supplied yet. The letter and reasons are written as heartfelt editable first drafts in Karl's voice, not as verified facts.
- No custom domain supplied; the project uses its free `*.vercel.app` URL.

## Product Principles

1. **Feel first.** Every visual and motion choice exists to make LJ feel loved, not to show off technique for its own sake.
2. **Personal beats polished-generic.** Real photos and Karl's own details should slot in easily and take centre stage.
3. **Build it like a film.** One coherent cinematic world, paced with loud and quiet moments, not a stack of unrelated effect demos.
4. **Never break the spell.** Loading, missing photos, slow devices, and reduced-motion settings all get a considered experience.
5. **Easy to keep alive.** Adding a photo should be as simple as dropping it into a folder and pushing.

## Accessibility & Inclusion

- Keyboard-operable controls with visible focus states; semantic headings and landmarks.
- A complete `prefers-reduced-motion` path that preserves meaning and interactivity without large spatial motion.
- Alt text for photographs, with editable descriptions.
- WCAG AA contrast targets for text on every colour field.

## Explicit-brief assumptions

_These were inferred from the brief because it was self-contained and no clarifying round was supplied before the build._

- The site is public and uses a free Vercel URL.
- The primary audience is LJ, with Karl as the editor/owner.
- English is the language of the site.
- A "2026 journey" is framed as a year-in-us retrospective; no specific milestones were stated, so none were invented.
- The GitHub repository is public so the Vercel Git connection is immediate and the site is easy to share.
