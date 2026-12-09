# Lorelai Raras — Portfolio

My personal site: a storybook-style portfolio where each section turns like a page, plus a few little rooms to wander into — a channel menu, a digital garden, a guestbook with a drawing board, and a sticker playground. Built around a Y2K-inspired design (starfield, window-chrome panels, pixel accents), kept clear enough for recruiters.

**Live:** https://lorelairaras.github.io/Portfolio/ · **Resume:** [PDF](public/LorelaiRaras-Resume.pdf) · **Contact:** [lorelairaras@gmail.com](mailto:lorelairaras@gmail.com)

## Stack

- **React 18** — component-driven sections
- **Vite** — dev server and multi-page build (`index`, `resume`, `garden`, `guestbook`, `playground`)
- **Tailwind CSS** — utilities, plus the retro layer in `src/index.css` and `src/styles/additions.css`
- **anime.js** — entrance and page-flip animations, loaded only when motion is allowed (`src/lib/anime.js`)
- **Vitest** — unit tests for the guestbook logic
- **GitHub Actions** — builds and deploys `dist/` to GitHub Pages

## Structure

```
index.html, resume.html, garden.html, guestbook.html, playground.html   ← one HTML entry per page
src/
  data/
    content.js     ← profile, experience, skills, projects, certifications (mirrors the resume PDF)
    garden.js      ← Digital Garden notes (edit freely)
    guestbook.js   ← featured guestbook wall (entries you choose to pin)
    stickers.js    ← collectible stickers hidden around the site
  components/      ← sections, ChannelHub, SubpageShell (shared frame for standalone pages), effects
  pages/           ← garden/, guestbook/ (incl. lazy-loaded DrawingBoard), playground/, mount.jsx
  resume/          ← resume viewer page
  lib/             ← storage, guestbook validation, sound, stickers, section jumps (plain JS, testable)
  hooks/           ← useTheme, useReveal, useSound
scripts/optimize-images.mjs   ← makes web-sized profile photos from assets-src/Profile.jpg
```

## Features

- Quick path: Resume, Projects and Email buttons sit right under the intro, near the top of the home page; no splash screen
- Honest project labels: each project card says **Working**, **Prototype**, **Mockup**, **Simulated** or **Academic**, with a legend
- Storybook navigation on desktop: mouse wheel and arrow keys flip pages; phones scroll normally
- Channel menu: rounded tiles, a live clock bar, and a guestbook mail button
- Resume viewer: inline PDF on desktop, text version + open/download on phones, print-friendly
- Digital Garden: scrapbook notes, a "last watered" date, and "coming soon" shelves for garden notes, a PromptLab sampler, and photo / kitchen / media shelves
- Guestbook: write a message (with optional kaomoji) or draw (mouse/touch/stylus, palette, brush size, eraser, undo/redo, clear), preview, and keep it — see "How the guestbook works"
- Sticker playground: find sparkles hidden around the site, then decorate a corkboard (drag or arrow keys)
- Optional interface sounds — **off by default**, toggle with the ♪ button
- Reading progress bar, experience timeline, expandable project cards, 88×31 web buttons
- Dark starfield / light pastel themes (follows the OS until you choose)
- Pixel cursor with a sketch-ring follower (desktop only)
- Accessibility (aiming for WCAG 2.2 AA): respects `prefers-reduced-motion`, skip link, solid 3px focus ring, labelled form fields, touch targets of at least 24px (most are 44px)
- SEO: sitemap, robots.txt, JSON-LD; custom 404

## Editing content

| What | Where |
|---|---|
| Job, skills, projects, certifications | `src/data/content.js` (keep in step with `public/LorelaiRaras-Resume.pdf`) |
| How finished a project is | `evidence` on each project in `src/data/content.js` — one of `working`, `prototype`, `mockup`, `simulated`, `academic` |
| Digital Garden | `src/data/garden.js` — set `lastUpdated`; an item with `value: null` shows "✎ fill me in" during `npm run dev` and is hidden on the live site. Fill the "coming soon" sections the same way |
| Featured guestbook entries | `src/data/guestbook.js` — drawings go in `public/guestbook/` |
| Resume PDF | replace `public/LorelaiRaras-Resume.pdf` (same filename) |
| Profile photo | replace `assets-src/Profile.jpg`, then run `npm run images` |

## How the guestbook works

There is no server. Entries are validated (length limits, control characters stripped, drawings must be PNG data from the board) and saved only in the visitor's own browser (`localStorage`), so nothing is collected or sent anywhere and there is nothing to moderate or rate-limit. Visitors can email you a note or their downloaded drawing; to show it to everyone, add it to `src/data/guestbook.js`.

## One-time setup

- **Contact form** — create a free form at [formspree.io](https://formspree.io) and paste its ID into `contactForm.formspreeId` in `src/data/content.js`. Until then the form opens the visitor's email client.
- **Project screenshots** — drop 16:9 PNGs into `public/projects/` and set each project's `shot`.
- **Analytics** — optional GoatCounter snippet in `index.html` (commented out).

## Run locally

```
npm install
npm run dev       # dev server
npm test          # unit tests
npm run build     # production build into dist/
```

## Deploy

Merging to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages.
Make changes on a branch (`feat/…`, `fix/…`, `docs/…`) and open a pull request first.
(One-time: repo Settings → Pages → Source → "GitHub Actions".)

## Privacy

The site has no server, cookies, or analytics, and guestbook entries stay in the visitor's own browser. Two third parties can still see visitor data: fonts load from Google Fonts (which receives the visitor's IP address), and if a Formspree ID is set, contact-form messages are sent to Formspree. If a shared guestbook or stored contact form is ever added, it will need a privacy notice, a retention rule, and moderation first (Philippine Data Privacy Act 2012; Singapore PDPA).

## Contact

📧 **[lorelairaras@gmail.com](mailto:lorelairaras@gmail.com)** · [LinkedIn](https://linkedin.com/in/lorelai-raras) · [GitHub](https://github.com/lorelairaras)

## Changelog

| Version | Date | Change |
|---|---|---|
| 4.1.0 | 2026-12-09 | Removed the splash screen; Resume / Projects / Email buttons moved to the top of the hero; Projects moved after Experience; honest project labels; "coming soon" garden shelves; lazy-loaded animations; stronger focus ring; README refresh |
| 4.0.1 | 2026-12-09 | New resume PDF; site content aligned to it |
| 4.0.0 | 2026-11-22 | Storybook redesign, channel menu, garden, guestbook, sticker playground |
