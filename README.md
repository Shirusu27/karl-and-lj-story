# Karl & LJ — Our 2026 Story

A cinematic, scrollable love letter from Karl Angelo Medina to LJ Caballero — built as a one-page **Sunset Cinema** film: a title-card preloader, a sunset hero, a word-by-word manifesto, a pinned horizontal reel, a deck of little reasons, a long paper letter, and a confetti heart finale.

- **Live site:** https://karl-and-lj-story.vercel.app
- **Repository:** https://github.com/Shirusu27/karl-and-lj-story
- **Stack:** Vite 7 + React 19 + TypeScript, Framer Motion, Lenis, canvas-confetti, `@vercel/analytics`, self-hosted fonts. Deployed on Vercel.

---

## 📸 Put your photos here → `public/photos/`

No photos have been added yet — every image slot is currently a designed sunset placeholder so the site already looks finished. Drop real photos into **`public/photos/`** and they replace the placeholders automatically on the next `npm run dev` or Vercel deploy.

Name files in the order you want them to appear (JPG, PNG, WEBP, AVIF or GIF):

| File starts with | Where it appears |
| --- | --- |
| `01` | Big arched portrait in the opening hero |
| `02` | Small taped polaroid overlapping the arch ("my favorite person, always") |
| `03` | Taped polaroid in the love-letter section |
| `04` – `12` | Frames in the horizontal "Our year, on film" reel, in order |
| `13` and up | Extra frames appended to the end of the reel |

Examples that work as-is:

```text
public/photos/01-karl-and-lj.jpg
public/photos/02-us-being-silly.jpg
public/photos/03-favorite-day.png
public/photos/04-january.webp
...
public/photos/12-one-more-night.jpg
```

- Files are sorted naturally by number, so `02` always comes before `10`.
- Portrait photos look best in the hero arch, polaroids and reel frames (roughly 4:5); landscape photos are cropped with `object-fit: cover`, never stretched.
- Keep each photo under ~2 MB (around 1600–2200 px on the long edge) so the page stays quick on a phone.
- Fewer than three photos? Any unfilled slot keeps its designed placeholder. Zero photos? The whole site still works.
- `public/photos/README.txt` carries the same cheat sheet inside the folder.

## 🎵 Optional: your song → `public/music/`

Drop one audio file named `our-song.mp3` (or `.m4a`, `.ogg`, `.wav`) into `public/music/`. A little frosted "Play our song" pill with a spinning vinyl appears at the bottom-left of the site. It never autoplays; LJ presses play when she wants to. No file means no button. Keep it under ~8 MB.

## ✍️ Change any word → `src/data/story.ts`

Every caption, reason, promise and line of the letter lives in one file: **`src/data/story.ts`**.

- `hero`, `manifesto`, `wordMarquee` (the coral word strip), `reel.frames` (reel captions), `reasons.items` (the eight cards), `letter`, `finale.notes`, `footer`.
- In the letter, wrap words in `**double asterisks**` for a yellow highlighter stroke and `*single asterisks*` for italics.
- The current letter and reasons are a heartfelt first draft in Karl's voice. Add your own real dates, inside jokes and memories before sharing — no milestones were invented.
- Photo slots are **not** listed in this file; the role order is fixed (`01` hero, `02` polaroid, `03` letter, `04+` reel) and comes from the files in `public/photos/`.

## 💻 Run it locally

Requires **Node.js 22 or newer**.

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # type-check + production build into dist/
npm run preview    # http://127.0.0.1:4173
npm run sync:media # rebuild src/generated/media.json from public/photos + public/music
```

`sync:media` runs automatically before `dev` and `build`. The generated manifest is committed so the site also builds on a fresh clone before you add photos.

## 🚀 Publishing

The repository is connected to Vercel. **Any push to `main` triggers a production deploy** — so adding a photo is: drop it in `public/photos/`, commit, push, wait for the deploy, done.

```bash
git add .
git commit -m "Add our photos"
git push
```

Manual deploy (optional):

```bash
npx vercel deploy --prod
```

There are no environment variables or secrets needed; the site is fully static. Vercel Web Analytics is enabled for the project and `@vercel/analytics` is mounted in `src/App.tsx`, so page views show up under **Vercel → Project → Analytics** once the production site is visited.

## 🗺️ Project map

```text
public/
  photos/               ← drop real photos here (01, 02, 03, 04…)
  music/                ← optional our-song.mp3
  favicon.svg, og.png, apple-touch-icon.png
scripts/
  sync-media.mjs        builds src/generated/media.json from the two folders
src/
  App.tsx               section order, preloader state, analytics
  data/story.ts         ALL editable copy, letter, reasons, captions
  generated/media.json  auto-written photo + song manifest (do not hand-edit)
  lib/media.ts          slot → photo lookups shared by components
  components/           Preloader, Header, Hero, Manifesto, Film, Reasons,
                        LoveLetter, Finale, Footer, MusicPlayer, StoryPhoto, …
  styles/               global tokens + one stylesheet per section
  hooks/useMediaQuery.ts
DESIGN.md               visual system and guardrails (Sunset Cinema)
PRODUCT.md              product truth, audience, principles, assumptions
.impeccable/design.json Impeccable design sidecar (tokens, components, narrative)
```

## ♿ Accessibility & motion

- `prefers-reduced-motion` gets a full alternate experience: no preloader, no smooth-scroll hijack, no pinned reel (it becomes a snap-scrolling rail), no looping icon/heart pulses, and content reveals become simple fades.
- Keyboard: skip link, visible 3px butter focus rings, focusable reason dots and heart button; reason changes and finale notes are announced through polite live regions.
- Designed placeholders are labelled as placeholders for assistive tech and are swapped for the real `<img>` with your editable `alt` text as soon as a photo exists.
- Colour, type and contrast decisions are documented in [`DESIGN.md`](./DESIGN.md).

## 🎨 Design workflow

The visual system was built and refined with the **Impeccable** skill: `PRODUCT.md` holds the product truth, `DESIGN.md` captures the Sunset Cinema design system (tokens, type, elevation, components, do's and don'ts), and `.impeccable/design.json` is the live sidecar. The deliberate exceptions flagged by `impeccable detect` — hard ink offsets on the paper card deck, the taped photo on the letter sheet, ruled-paper stripes, and one Spectral italic accent word per section title — are documented in `DESIGN.md` as intentional parts of the world.

---

Made with all my heart, by Karl, for LJ. **Here's to us.** ♥
