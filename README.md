# Alaala 2026 — For LJ, from Karl

A year-end memory box from **Karl Angelo Medina** to **LJ Caballero**: twelve keepsakes on one thread, a large envelope that opens to reveal Karl's letter, a letter that burns into a blooming rose, and the kept heart-button finale. Built as an editorial, physical-feeling page — not a blog template — on the original Sunset palette.

- **Live site:** https://karl-and-lj-story.vercel.app
- **Repository:** https://github.com/Shirusu27/karl-and-lj-story
- **Stack:** Vite 7 + React 19 + TypeScript, Framer Motion, Lenis, canvas-confetti, `@vercel/analytics`, self-hosted Bricolage Grotesque / Courier Prime / Spectral / Caveat. Deployed on Vercel.

---

## ♥ Photos → `public/photos/`

All 26 real photos live in **`public/photos/`**, named with the slot number they fill. Drop or replace a file and it appears on the next `npm run dev` or Vercel deploy. A missing slot keeps its designed numbered placeholder (currently **07 — Lei's Resort** and **13 — December 2026**), so the site never shows a broken image.

| File starts with | Where it appears |
| --- | --- |
| `01` | Cover print in the opening "2026. It started with a smile I couldn't forget." hero |
| `02` | Chapter 01 — The girl whose smile I couldn't forget (first year, SCC) |
| `03` | Chapter 02 — My first attempt to talk to you (PADULA) |
| `04` | Chapter 03 — The day I finally told you (November 1, TikTok) |
| `05` | Chapter 04 — Rotonda, and the first flowers I ever gave you |
| `06` | Chapter 05 — We talked like the night would wait for us (24/7 calls) |
| `07` | Chapter 06 — The hugs I still remember (Lei's Resort) — *placeholder* |
| `08` | Chapter 07 — I watched you become a Dean's Lister |
| `09` | Chapter 08 — Cebu. I hurt you, and I won't dress it up |
| `10` | Chapter 09 — Two years. We didn't pretend it was perfect (second anniversary) |
| `11` | Chapter 10 — The Skyrim PowerPoint (intermission) |
| `12` | Chapter 11 — The games we kept coming back to |
| `13` | Chapter 12 — Different desks. Same story. (GSIS / DILG internships, December 2026) — *placeholder* |
| `14` and up | Extra prints in "Little things I didn't want to leave out", before the envelope |

What is in the folder right now, in order:

```text
01-cover-doomsday.jpg            14-random-date-chowking.jpg
02-first-year-class.jpg          15-her-cousin.jpg
03-padula-recollection.jpg       16-video-call-afternoon.jpg
04-november-chat.png             17-plaza-2025.jpg
05-rotonda-flowers.jpg           18-video-call-morning.jpg
06-calls-teasing.jpg             19-flower-in-my-ear.jpg
08-deans-listers.jpg             20-dapitan-snow-world.jpg
09-cebu-seaside.jpg              21-birthday-2025.jpg
10-anniversary-ring.jpg          22-birthday-2026-gifts.jpg
11-skyrim.jpg                    23-date-brewkid.jpg
12-wuthering-waves.jpg           24-before-doomsday.jpg
(07 — placeholder)               25-library.jpg
(13 — placeholder)               26-random-at-home.jpg
                                 27-with-her-cat.jpg
                                 28-boat-to-cebu.jpg
```

- Files are sorted naturally by number, and each file's leading number is its slot, so gaps stay gaps.
- `03-padula-recollection.jpg` was rotated 90° counter-clockwise and `17-plaza-2025.jpg` was rotated 90° clockwise so they sit upright. `15-her-cousin.jpg` was flipped horizontally so the restaurant sign reads correctly, and `11-skyrim` / `12-wuthering-waves` were converted from PNG to JPG. Originals were downsized to at most ~1920 px on the long edge.
- Photos sit in taped print windows; portrait and landscape both work (`object-fit: cover`), and a slot can opt into `fit: 'contain'` and `position` (CSS `object-position`) in `story.ts`.
- The keepsake artifacts beside each print (ticket, receipt, certificate, boarding pass, call card, pool pass, Skyrim slides, game shelf, badges) are drawn in code and do not need image files.
- `public/photos/README.txt` carries the same cheat sheet inside the folder.

## ♪ Music → `public/music/`

`public/music/that-smile-is-a-trap.mp3` is **"That Smile is a Trap" — Auric Veil** (MP3, about 3:25, looped). It never autoplays on page load. The first time the envelope is opened, the song starts inside that click and loops; a paper pill with a spinning record appears at the bottom-left with **Pause our song / Play our song**. If the browser refuses the automatic start, the pill stays visible and one tap starts playback. The music keeps playing through the letter burning and the rose. No audio file means the pill stays hidden. Keep it under ~8 MB.

## ✎ Change any word → `src/data/story.ts`

Every caption, chapter, keepsake label, envelope line, letter paragraph and finale note lives in one file: **`src/data/story.ts`**.

- `hero` — dateline, time, hand note, "2026.", headline, accent word, intro, index, cover slot.
- `chapters` — the twelve chapters: `id`, `number`, `tag`, `title`, `accent`, `paragraphs`, `handNote`, `photo` slot/alt/label/optional `fit`/`position`, and `art` type.
- `keepsakes` — text inside the designed artifacts (PADULA ticket, message bubbles, flower receipt, call card, pool pass, Dean's Lister certificate, Cebu boarding pass, anniversary note, Skyrim slides, game shelf, GSIS/DILG badges).
- `extras` — heading and per-slot captions for photos 14+.
- `letterSection` — envelope lines ("For LJ", "from Karl — your Dolce, your kap"), seal prompt, stamp/postmark, the **Click me** burn label, and the rose captions.
- `letter` — the 51 paragraphs of `New Year 2026 LSM.docx`, verbatim and unedited. Do not add a salutation, sign-off or P.S. inside the letter; the first paragraph is styled as the greeting and the last as the closing.
- `finale` — kept heart-button section: title, sub, status, button label, prompts and rotating notes (including Dolce / kap).
- `footer` and `music` — closing identity, replay label and music control labels.

The current copy is Karl's supplied story. Treat the hard chapters carefully: chapter 08 (Cebu) and chapter 09 (anniversary) plainly admit the harm Karl caused, take responsibility, and commit to boundaries — never soften or romanticise them. The letter inside the envelope is untouched LSM text. Photo slots are **not** listed in this file; the slot is the leading number in `public/photos/`.

## ▶ Run it locally

Requires **Node.js 22 or newer**.

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # type-check + production build into dist/
npm run preview    # http://127.0.0.1:4173
npm run sync:media # rebuild src/generated/media.json from public/photos + public/music
```

`sync:media` runs automatically before `dev` and `build`. The generated manifest is committed so the site also builds on a fresh clone before you add photos.

## ⇪ Publishing / redeploying

The repository is connected to Vercel. **Any push to `main` triggers a production deploy** — so adding a photo or changing copy is:

```bash
git add .
git commit -m "Add our photos and music"
git push
```

Wait a minute or two for the Vercel deployment to finish, then refresh https://karl-and-lj-story.vercel.app. You can also deploy manually from the project folder:

```bash
npx vercel deploy --prod
```

There are no environment variables or secrets needed; the site is fully static. Vercel Web Analytics is enabled for the project and `@vercel/analytics` is mounted in `src/App.tsx`, so page views show up under **Vercel → Project → Analytics** once the production site is visited.

## ⌘ Project map

```text
public/
  photos/               ← real photos named by slot (01 cover, 02–13 chapters, 14+ extras)
  music/                ← that-smile-is-a-trap.mp3
  favicon.svg, og.png, apple-touch-icon.png
scripts/
  sync-media.mjs        builds src/generated/media.json from the two folders
src/
  App.tsx               section order, preloader state, music element, analytics
  data/story.ts         ALL editable copy, chapters, keepsakes, letter, finale
  generated/media.json  auto-written photo + song manifest (do not hand-edit)
  lib/media.ts          slot → photo lookup shared by components
  lib/accent.tsx        renders the one accent phrase per heading
  lib/scroll.ts         Lenis-aware smooth scroll helper
  components/           Preloader, Header, Hero, Timeline, KeepsakeArt, Extras,
                        Letter, RoseBloom, Finale, Footer, MusicPlayer, ChapterRail,
                        SkyrimDeck, PhotoCard, StoryPhoto, …
  styles/               global tokens + hero.css, timeline.css, letter.css, finale.css
  hooks/useMediaQuery.ts
DESIGN.md               visual system and guardrails (Alaala 2026 — Year-End Memory Box)
PRODUCT.md              product truth, audience, principles, assumptions
.impeccable/design.json Impeccable design sidecar (tokens, components, narrative)
```

## ♿ Accessibility & motion

- `prefers-reduced-motion`: no preloader wait, no smooth-scroll hijack, no looping pulses/orb/confetti, no flap fold, no burn animation and no petal rain/sway — the envelope opens the letter immediately, "Click me" swaps to a still rose, and focus moves to each stage.
- Keyboard: skip link, visible 3px marigold focus rings, the envelope is a real button that opens with Enter/Space, the opened letter receives focus, the "Click me" burn button and "Read it again" reset are real buttons, "Fold it back" returns to the envelope, Skyrim slides, the music pill and the heart button are keyboard operable.
- Music only starts from the envelope click; if playback is blocked the pill stays visible and announces that one tap will start it. The pill is a toggle with `aria-pressed`.
- The burning status and blocked-music hint are announced through polite live regions; the rose is labelled as an image and receives focus when it blooms.
- Designed placeholders are labelled for assistive tech and are swapped for the real `<img>` with editable `alt` text as soon as a photo exists.
- The finale notes are announced through a polite live region.
- Colour, type, motion and contrast decisions are documented in [`DESIGN.md`](./DESIGN.md).

## ✦ Design workflow

The redesign was shaped with the **Impeccable** skill: `PRODUCT.md` holds the product truth, `DESIGN.md` captures the Alaala 2026 memory-box design system (tokens, type, layout, elevation, components, do's and don'ts), and `.impeccable/design.json` is the live sidecar. The world keeps the original Sunset palette and the heart finale, replaces the old film/blog structure with a thread of keepsakes, and adds the large opening envelope with the verbatim LSM letter, the burn-to-rose moment, and looping music.

---

Made with all my heart, by Karl, for LJ. **Our story is still being written.** ♥
