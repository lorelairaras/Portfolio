# Portfolio Update Report — v1.1.0

| Field | Value |
|---|---|
| Project | Personal portfolio (`lorelairaras.github.io/Portfolio`) |
| Site version | 4.0.0 (`package.json`) |
| Report version | 1.1.0 |
| Date | 2026-11-22 |
| Status | Implemented and tested locally — not pushed |

## Changelog (this document)

| Version | Date | Change |
|---|---|---|
| 1.0.0 | 2026-11-22 | First report covering the v4 portfolio update |
| 1.1.0 | 2026-11-22 | Added independent review results and fixes (section 7b); corrected course count to 36; source photo moved to `assets-src/` |

---

## 1. What was already there, and what changed

**Kept as-is (the site's identity):** pink/black Y2K window-chrome look, gothic + pixel fonts, starfield and scanlines, pixel cursor and sketch-ring follower, boot splash, ticker, the desktop storybook page-flip, section dividers and sigils, dark/light theme, contact form with mailto fallback, workflow and services sections, 404 page, SEO files.

**Broken before this update and now fixed:**
- Profile photo and resume PDF were renamed in the working tree (`pfp.jpg` → `Profile.jpg`, `Lorelai-Raras-Resume.pdf` → `LorelaiRaras-Resume.pdf`), so images and the PDF download 404'd.
- The resume page never applied the theme (always light) and `localStorage` access could throw in private browsing.
- Profile photo was 2.5 MB; now 11 KB / 47 KB web sizes.

**Improved:** all professional content now mirrors the PDF; skills split into 7 categories with "used professionally" vs "in progress"; projects show role, status, demo and repo; certifications list merges the PDF (32 courses) with the 4 extra credentialed courses already on the site (36 total — none dropped or invented; courses without a credential link show as plain text).

## 2. New features and where they live

| Feature | Location |
|---|---|
| Channel menu (tiles, live clock bar, guestbook mail button) | `src/components/ChannelHub.jsx` — page 2 of the storybook |
| Resume viewer (inline PDF on desktop, text version + open/download on phones, print) | `resume.html`, `src/resume/ResumePage.jsx` |
| Digital Garden + site changelog | `garden.html`, `src/pages/garden/`, data in `src/data/garden.js`, `src/data/changelog.js` |
| Guestbook (write / draw, preview, your entries, featured wall, counter) | `guestbook.html`, `src/pages/guestbook/`, logic in `src/lib/guestbook.js` |
| Sticker playground (sticker book + corkboard) | `playground.html`, `src/pages/playground/`, stickers in `src/data/stickers.js` |
| Hidden collectible sparkles | `src/components/HiddenSticker.jsx` (hero, menu, footer, garden, guestbook, resume) |
| Optional sounds (off by default) | `src/lib/sound.js`, `src/components/SoundToggle.jsx` |
| Experience timeline, expandable project cards, reading-progress bar | `Experience.jsx`, `Projects.jsx`, `App.jsx` |
| 88×31 web buttons, footer page links | `src/components/Footer.jsx` |
| Shared standalone-page frame | `src/components/SubpageShell.jsx` |

## 3. How the guestbook stores and moderates entries

Per your decision, the guestbook has **no server**:
- Entries are validated (name ≤ 32 chars, message ≤ 280, control/bidi characters stripped, kaomoji from a fixed list, drawings must be base64 PNG from the board, ≤ 350 KB) and saved in the visitor's own browser under `lr-guestbook-v1` (max 24 entries).
- Everything read back from storage is re-validated, so hand-edited data can't inject markup or non-PNG images. Text is rendered by React (escaped), never as HTML.
- Visitors see only their own entries; they can delete them and download drawings.
- **Moderation** = the featured wall: you choose what everyone sees by adding entries to `src/data/guestbook.js`. Visitors can email you notes or drawings via the link on the page.
- No personal data is collected, so there is nothing to rate-limit or spam-filter.

## 4. Environment variables and external services

None required. Optional, unchanged from before: Formspree form ID (`contactForm.formspreeId`) and GoatCounter analytics. No keys or secrets are in the code.

## 5. Editing the Digital Garden

Edit `src/data/garden.js`: update `lastUpdated` (YYYY-MM-DD), change item `value`s, add sections. An item with `value: null` shows "✎ fill me in" while running `npm run dev` and is hidden on the live site. "Recently exploring" and "On rotation" (reading / listening / watching) are placeholders waiting for your own picks — I didn't invent any. Add a line to `src/data/changelog.js` when you ship something.

## 6. Responsive and accessibility improvements

- Skip link; `main` landmark; labelled sections; headings receive focus after menu navigation.
- Controls are ≥ 44px (theme, sound, menu, dock, page arrows, segmented buttons, sticker pieces ≥ 32px).
- Menu button works at all widths and closes with Escape; arrow-key page flipping ignores form fields.
- Guestbook: labelled fields, inline error messages linked with `aria-describedby`, `aria-invalid`, live status region, keyboard-operable tabs (arrow keys), toggle buttons with `aria-pressed`.
- Corkboard stickers can be moved with arrow keys and removed with Delete.
- `prefers-reduced-motion` disables hover motion, transitions and page-flip effects; the page-flip fade no longer starts from fully transparent.
- Text colours moved to darker pinks (`#b00055` / `#d9006c`) where they were small text on light backgrounds.
- No horizontal overflow at 375px on any page (measured).

## 7. Test results and remaining limitations

**Automated:** `npm test` — 20/20 unit tests pass (validation, XSS-style inputs, unsafe image URLs, tampered storage, quota/blocked storage). `npm run build` succeeds for all five pages.

**Browser checks (local production preview, Chromium):** guestbook validation → preview → submit → persists after reload → delete; drawing, eraser, undo/redo, submit and render of the PNG; sticker collect → playground count → place, keyboard-move and drag → saved; resume inline PDF on desktop and text-first fallback on a phone-sized touch viewport; mobile menu links and Escape; no horizontal overflow at 375px.

**Bugs found and fixed during testing:** desktop header squeezed the name to zero width at 1280px; strokes didn't draw when the browser returned an empty coalesced-events list; pointer capture errors could stop drawing; page-flip fade could leave tiles nearly invisible when animation frames were throttled.

**Limitations / not verified:**
- Not tested on a real iPhone or Android phone — only emulated sizes in Chromium. iOS Safari PDF behaviour is based on known platform behaviour.
- No automated accessibility scanner (axe) or screen-reader pass was run.
- Guestbook entries are per-browser by design; clearing site data removes them.
- 12 courses from the PDF have no credential link yet (`url: null` in `content.js`).
- The original photo (2.5 MB, with camera metadata) now lives in `assets-src/` (git-ignored, not deployed); only the optimised copies are committed.

## 7b. Independent review (separate reviewer, no part in the build)

A separate reviewer read the code against the requirements. It found 13 items: 0 high, 6 medium, 7 low. What was done:

| # | Finding | Outcome |
|---|---|---|
| 1 | Drawing board treated "empty" by history position — blank drawings could be submitted after Clear, real ones blocked after long sessions | Fixed — each undo frame records whether the board is blank |
| 2 | Undo history could use ~115 MB on phones | Fixed — 12 frames at ≤1.5× density (~26 MB max) |
| 3 | Switching Write/Draw tabs discarded unsaved work | Fixed — both panels stay mounted |
| 4 | "Storage full" showed an unsaved entry and allowed duplicates | Fixed — nothing changes on quota errors; size budget checked before saving; max 8 drawings |
| 5 | Tabs had `aria-pressed`, dangling `aria-controls`, no Home/End | Fixed |
| 6 | Sticker toast could be clipped and vanished after 2.6s despite holding a link | Fixed — viewport-anchored, wraps, stays until dismissed (✕ or Escape) |
| 7 | iPad got the inline PDF (static first page only) | Fixed — all touch-first devices get the text version + open/download |
| 8 | Error focus used last render's state | Fixed |
| 9 | Preview live regions mounted with content (not announced) | Fixed — live region always present |
| 10 | Hero entrance animation started from opacity 0 | Fixed — starts at 0.35 |
| 11 | 2.5 MB original photo (with Exif) was being deployed | Fixed — moved to git-ignored `assets-src/` |
| 12 | Wording vs PDF ("October 2026", "prevention reviews", Python/SQL placement, intern company name) | Python · SQL · MySQL added to "Frontend & Development". The other wording comes from your brief and was kept — please confirm |
| 13 | Clock had no accessible name | Fixed — `role="img"` with a label |

After the fixes: 20/20 tests pass and the build succeeds. In the browser I re-checked tab persistence, Clear and blank-submit refusal, undo after Clear, and the tab ARIA attributes.

**Confidence:** high for logic and content accuracy (unit-tested and browser-checked); medium for real-device behaviour on iOS and Android, since those were only emulated.

## 8. Commits

See the git log for the focused Conventional Commits made for this update (no push).

## Standards-readiness check

This is a personal site rather than a certification artefact; the relevant points if it ever sits inside an ISO 27001 / SOC 2 / DPTM scope:
- **Data minimisation (DPTM / PDPA, GDPR Art. 5):** met — the guestbook collects nothing server-side; no cookies.
- **Secrets management (ISO 27001 A.8.24 / SOC 2 CC6.1):** met — no keys in code; Formspree ID is public by design.
- **Change management (ISO 9001 7.5, ISO 27001 A.8.32):** met — versioned changelog, Conventional Commits, CI deploy.
- **Would need rework:** adding a shared (server) guestbook later would need a privacy notice, retention rule, moderation log and rate limiting.

## Documents that follow standards / can be generated without approval

| Document | Standard / practice | Needs your approval? |
|---|---|---|
| README (setup, editing guide) | Common open-source README practice | No — generated |
| This report | ISO 9001 7.5 documented information | No — generated |
| Changelog entries | Keep a Changelog / SemVer | No — generated |
| Featured guestbook entries, garden "on rotation" picks | Personal content | **Yes — yours to write** |
