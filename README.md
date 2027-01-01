# Alaala 2026 — For LJ, from Karl

A year-end memory box from **Karl Angelo Medina** to **LJ Caballero**: eleven keepsakes on one thread, a large envelope that opens to reveal a letter, and the kept heart-button finale. Built as an editorial, physical-feeling page — not a blog template — on the original Sunset palette.

- **Live site:** https://karl-and-lj-story.vercel.app
- **Repository:** https://github.com/Shirusu27/karl-and-lj-story
- **Stack:** Vite 7 + React 19 + TypeScript, Framer Motion, Lenis, canvas-confetti, `@vercel/analytics`, self-hosted Bricolage Grotesque / Courier Prime / Spectral / Caveat. Deployed on Vercel.

---

## ♥ Put your photos here → `public/photos/`

No photos have been added yet — every slot is a designed numbered print (slot number, heart doodle, chapter label and "a print waiting for us") so the site already looks finished. Drop real photos into **`public/photos/`** and they replace the placeholders automatically on the next `npm run dev` or Vercel deploy.

Name files in the order you want them to appear (JPG, PNG, WEBP, AVIF or GIF):

| File starts with | Where it appears |
| --- | --- |
| `01` | Cover print in the opening "2026. It started with a smile I couldn't forget." hero |
| `02` | Chapter 01 — The girl whose smile I couldn't forget (first year, SCC) |
| `03` | Chapter 02 — My first attempt to talk to you (PADULA) |
| `04` | Chapter 03 — The day I finally told you (November 1, TikTok) |
| `05` | Chapter 04 — Rotonda, and the first flowers I ever gave you |
| `06` | Chapter 05 — We talked like the night would wait for us (24/7 calls) |
| `07` | Chapter 06 — The hugs I still remember (Lei's Resort) |
| `08` | Chapter 07 — I watched you become a Dean's Lister |
| `09` | Chapter 08 — Cebu. The trip that almost ended everything |
| `10` | Chapter 09 — Two years. We didn't pretend it was perfect (second anniversary) |
| `11` | Chapter 10 — The Skyrim PowerPoint (intermission) |
| `12` | Chapter 11 — Different desks. Same story. (GSIS / DILG internships, December 2026) |
| `13` and up | Optional extra prints in "Little things I didn't want to leave out", before the envelope |

Examples that work as-is:

```text
public/photos/01-karl-and-lj.jpg
public/photos/02-first-year.jpg
public/photos/03-padula.jpg
public/photos/04-november-1.png
public/photos/05-rotonda-flowers.jpg
public/photos/06-sleepy-call.jpg
public/photos/07-leis-resort.jpg
public/photos/08-deans-lister.jpg
public/photos/09-cebu.jpg
public/photos/10-anniversary.jpg
public/photos/11-skyrim.jpg
public/photos/12-december-2026.jpg
```

- Files are sorted naturally by number, so `02` always comes before `10`.
- Photos are shown in a 4:5 print window with `object-fit: cover`, so portrait photos look best; landscape photos are cropped, never stretched.
- Keep each photo under ~2 MB (around 1600–2200 px on the long edge) so the page stays quick on a phone.
- Fewer than 12 photos? Any unfilled slot keeps its designed placeholder. Zero photos? The whole site still works.
- The keepsake artifacts beside each print (ticket, receipt, certificate, boarding pass, call card, pool pass, Skyrim slides, badges) are drawn in code and do not need image files.
- `public/photos/README.txt` carries the same cheat sheet inside the folder.

## ♪ Optional: your song → `public/music/`

Drop one audio file named `our-song.mp3` (or `.m4a`, `.ogg`, `.wav`) into `public/music/`. A small paper "Play our song" pill with a spinning record appears at the bottom-left. It never autoplays; LJ presses play when she wants to. No file means no button. Keep it under ~8 MB.

## ✎ Change any word → `src/data/story.ts`

Every caption, chapter, keepsake label, envelope line, letter paragraph and finale note lives in one file: **`src/data/story.ts`**.

- `hero` — dateline, time, hand note, "2026.", headline, accent word, intro, index, cover slot.
- `chapters` — the eleven chapters: `id`, `number`, `tag`, `title`, `accent`, `paragraphs`, `handNote`, `photo` slot/alt/label and `art` type.
- `keepsakes` — text inside the designed artifacts (PADULA ticket, message bubbles, flower receipt, call card, pool pass, Dean's Lister certificate, Cebu boarding pass, anniversary note, Skyrim slides, GSIS/DILG badges).
- `extras` — heading for optional photos 13+.
- `letterSection` — envelope titles, seal prompt, stamp/postmark, "my mi amore" and "from Karl, with all my heart".
- `letter` — dateline, salutation, body, sign-off, signature and P.S. Wrap words in `**double asterisks**` for a butter highlighter mark or `*single asterisks*` for italics.
- `finale` — kept heart-button section: title, sub, status, button label, prompts and rotating notes.
- `footer` and `music` — closing identity, replay label and music control labels.

The current copy is Karl's supplied story. Treat the hard chapters (chapter 09 and the letter) carefully: the admissions of harm, responsibility and boundary commitment are intentional and should not be softened into generic romance. Photo slots are **not** listed in this file; the role order is fixed by the numbers in `public/photos/`.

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

The repository is connected to Vercel. **Any push to `main` triggers a production deploy** — so adding a photo is:

```bash
git add .
git commit -m "Add our photos"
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
  photos/               ← drop real photos here (01 cover, 02–12 chapters, 13+ extras)
  music/                ← optional our-song.mp3
  favicon.svg, og.png, apple-touch-icon.png
scripts/
  sync-media.mjs        builds src/generated/media.json from the two folders
src/
  App.tsx               section order, preloader state, analytics
  data/story.ts         ALL editable copy, chapters, keepsakes, letter, finale
  generated/media.json  auto-written photo + song manifest (do not hand-edit)
  lib/media.ts          slot → photo lookup shared by components
  lib/accent.tsx        renders the one accent phrase per heading
  lib/scroll.ts         Lenis-aware smooth scroll helper
  components/           Preloader, Header, Hero, Timeline, KeepsakeArt, Extras,
                        Letter, Finale, Footer, MusicPlayer, ChapterRail,
                        SkyrimDeck, PhotoCard, StoryPhoto, …
  styles/               global tokens + hero.css, timeline.css, letter.css, finale.css
  hooks/useMediaQuery.ts
DESIGN.md               visual system and guardrails (Alaala 2026 — Year-End Memory Box)
PRODUCT.md              product truth, audience, principles, assumptions
.impeccable/design.json Impeccable design sidecar (tokens, components, narrative)
```

## ♿ Accessibility & motion

- `prefers-reduced-motion`: no preloader wait, no smooth-scroll hijack, no looping pulses/orb/confetti, no flap fold; the envelope still opens the letter immediately and moves focus to it.
- Keyboard: skip link, visible 3px marigold focus rings, the envelope is a real button that opens with Enter/Space, the opened letter receives focus, "Fold it back" returns to the envelope, Skyrim slides and the heart button are keyboard operable.
- Designed placeholders are labelled for assistive tech and are swapped for the real `<img>` with your editable `alt` text as soon as a photo exists.
- The finale notes are announced through a polite live region.
- Colour, type, motion and contrast decisions are documented in [`DESIGN.md`](./DESIGN.md).

## ✦ Design workflow

The redesign was shaped with the **Impeccable** skill: `PRODUCT.md` holds the product truth, `DESIGN.md` captures the Alaala 2026 memory-box design system (tokens, type, layout, elevation, components, do's and don'ts), and `.impeccable/design.json` is the live sidecar. The world keeps the original Sunset palette and the heart finale, replaces the old film/blog structure with a thread of keepsakes, and adds the large opening envelope.

---

Made with all my heart, by Karl, for LJ. **Our story is still being written.** ♥
