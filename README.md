# Lorelai Raras — Portfolio

My personal site: a storybook-style portfolio where each section turns like a page. Built around a Y2K-inspired design — starfield, window-chrome panels, pixel accents — kept clean enough for recruiters.

**Live:** https://lorelairaras.github.io/Portfolio/

## Stack

- **React 18** — component-driven sections
- **Vite** — dev server and build, two entries (`index.html`, `resume.html`)
- **Tailwind CSS** — utility styling plus a custom retro layer in `src/index.css`
- **anime.js** — entrance and page-flip animations
- **GitHub Actions** — builds and deploys `dist/` to GitHub Pages

## Structure

```
src/
  data/content.js      ← all copy lives here (edit content without touching components)
  components/          ← one component per section + effects (cursor, background, sigils)
  hooks/               ← useTheme (dark/light), useReveal (scroll fade-in)
  resume/              ← the /resume.html page, rendered from the same content data
```

## Features

- Storybook navigation on desktop: mouse wheel and arrow keys flip pages horizontally; mobile keeps normal vertical scroll
- Dark mode starfield with subtle scanlines; light mode pastel — follows OS preference, toggleable
- Pixel-art cursor with a grunge sketch-ring follower; theme-matched text selection
- Boot splash (`loading lorelai_raras.exe…`) once per session
- Contact form (Formspree, with a mailto fallback until the form ID is set)
- Resume as a page within the site (`/resume.html`) plus a downloadable PDF
- 24 Google/Coursera certifications, each linking to its verified credential
- Custom 404 (crashed-window style), pixel favicon, branded OG share image
- SEO: sitemap.xml, robots.txt, JSON-LD structured data
- Print-friendly resume page (Ctrl+P gives a clean black-on-white one-pager)
- Mobile hamburger navigation
- Respects `prefers-reduced-motion`; keyboard focus styles throughout

## One-time setup

- **Contact form** — create a free form at [formspree.io](https://formspree.io) and paste its ID into `contactForm.formspreeId` in `src/data/content.js`. Until then the form opens the visitor's email client instead.
- **Project screenshots** — drop 16:9 PNGs into `public/projects/` and point each project's `shot` field at them.
- **Analytics** — sign up free at [goatcounter.com](https://www.goatcounter.com), then uncomment the GoatCounter script in `index.html` and replace `YOURCODE`.

## Run locally

```
npm install
npm run dev
```

## Deploy

Push to `main` — the workflow in `.github/workflows/deploy.yml` builds and publishes to GitHub Pages.
(One-time setup: repo Settings → Pages → Source → "GitHub Actions".)

## Contact

lorelairaras@gmail.com · [LinkedIn](https://linkedin.com/in/lorelai-raras/) · [GitHub](https://github.com/lorelairaras)
