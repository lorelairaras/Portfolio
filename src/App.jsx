import { useEffect, useRef, useState } from "react";
import useTheme from "./hooks/useTheme";
import { nav, hero } from "./data/content";

import CursorFX from "./components/CursorFX";
import BackgroundFX from "./components/BackgroundFX";
import FloatingDock from "./components/FloatingDock";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ChannelHub from "./components/ChannelHub";
import Quote from "./components/Quote";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Workflow from "./components/Workflow";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Services from "./components/Services";
import ResumeCta from "./components/ResumeCta";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// each inner array renders as one storybook page (desktop)
const PAGES = [
  { id: "page-hero", parts: [Hero, Quote] },
  { id: "page-menu", parts: [ChannelHub] },
  { id: "page-about", parts: [About] },
  { id: "page-experience", parts: [Experience] },
  { id: "page-projects", parts: [Projects] },
  { id: "page-skills", parts: [Skills] },
  { id: "page-workflow", parts: [Workflow] },
  { id: "page-certs", parts: [Certifications] },
  { id: "page-services", parts: [Services, ResumeCta] },
  { id: "page-contact", parts: [Contact, Footer] },
];

const tickerItems = [...hero.chips, "jira", "confluence", "figma", "react", "tailwind", "sql"];

const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;
const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// the animation library is decorative, so it loads only when motion is allowed
let animeLib;
const loadAnime = () => (animeLib ??= import("./lib/anime"));

export default function App() {
  const { theme, toggle } = useTheme();
  const [activeSection, setActiveSection] = useState(null);
  const [page, setPage] = useState(1);
  const [progress, setProgress] = useState(0);
  const bookRef = useRef(null);

  const flip = (dir) => {
    const book = bookRef.current;
    if (!book) return;
    book.scrollBy({
      left: dir * book.clientWidth,
      behavior: prefersReduced() ? "auto" : "smooth",
    });
  };

  // wheel turns the page like a storybook; inner content still scrolls first
  useEffect(() => {
    const book = bookRef.current;
    if (!book) return;

    let cooling = false;

    const onWheel = (e) => {
      if (!isDesktop()) return;

      const pageEl = e.target.closest(".book-page");
      if (pageEl) {
        const down = e.deltaY > 0;
        const canDown = pageEl.scrollTop + pageEl.clientHeight < pageEl.scrollHeight - 2;
        const canUp = pageEl.scrollTop > 0;
        if ((down && canDown) || (!down && canUp)) return;
      }

      e.preventDefault();
      if (cooling || Math.abs(e.deltaY) < 8) return;
      cooling = true;
      setTimeout(() => (cooling = false), 650);
      flip(e.deltaY > 0 ? 1 : -1);
    };

    const onKey = (e) => {
      if (!isDesktop()) return;
      // never steal arrow keys from form fields, sliders, or the drawing board
      if (e.target.closest?.("input, textarea, select, [contenteditable], [role='slider']")) return;
      if (e.key === "ArrowRight") flip(1);
      if (e.key === "ArrowLeft") flip(-1);
    };

    const onScroll = () => {
      if (!isDesktop()) return;
      const next = Math.round(book.scrollLeft / book.clientWidth) + 1;
      setPage((prev) => (prev === next ? prev : next));
      const max = book.scrollWidth - book.clientWidth;
      setProgress(max > 0 ? book.scrollLeft / max : 0);
    };

    // phones and tablets scroll vertically instead
    const onWindowScroll = () => {
      if (isDesktop()) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };

    book.addEventListener("wheel", onWheel, { passive: false });
    book.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scroll", onWindowScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      book.removeEventListener("wheel", onWheel);
      book.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onWindowScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // entrance animation + a small flourish each time a page settles
  useEffect(() => {
    if (prefersReduced()) return;
    const mountedAt = performance.now();
    loadAnime()
      .then(({ animate, stagger }) => {
        // if the chunk arrived late the hero is already on screen; animating it now would flash
        if (performance.now() - mountedAt > 150) return;
        animate("#hero .badge-glow, #hero h1, #hero .hero-cta", {
          opacity: [0.35, 1],
          translateY: [16, 0],
          delay: stagger(70),
          duration: 550,
          ease: "outQuad",
        });
      })
      .catch(() => {}); // decorative only — a failed chunk load must not surface as an error
  }, []);

  useEffect(() => {
    if (prefersReduced() || !isDesktop()) return;
    const pageEl = bookRef.current?.children[page - 1];
    if (!pageEl) return;
    // starts partly visible so content is never stuck hidden if frames are throttled
    let live = true;
    loadAnime()
      .then(({ animate, stagger }) => {
        if (!live) return; // the reader already flipped past this page
        animate(pageEl.querySelectorAll(".hover-card, .win-title, .hub-tile"), {
          opacity: [0.35, 1],
          translateX: [36, 0],
          delay: stagger(40),
          duration: 420,
          ease: "outQuad",
        });
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [page]);

  // nav highlight follows whichever section is in view
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -40% 0px", threshold: 0.05 }
    );
    nav.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="text-gray-900 dark:text-gray-100 transition-colors duration-500 overflow-x-hidden">
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="read-progress" aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />
      <CursorFX />
      <BackgroundFX />
      <FloatingDock />

      <div className="lg:fixed lg:top-0 lg:inset-x-0 z-50 px-4 sm:px-6 pt-4">
        <div className="container mx-auto max-w-6xl">
          <Header theme={theme} onToggleTheme={toggle} activeSection={activeSection} />
          <div className="ticker mt-2 rounded-full glass" aria-hidden="true">
            <div className="ticker-track">
              {[0, 1].map((copy) => (
                <span key={copy}>
                  {tickerItems.map((item) => (
                    <span key={`${copy}-${item}`} className="mx-5">✦ {item}</span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main id="main" className="book" ref={bookRef} tabIndex={-1}>
        {PAGES.map(({ id, parts }) => (
          <div key={id} className="book-page">
            <div className="container mx-auto max-w-6xl px-4 sm:px-6 pt-4 lg:pt-0">
              {parts.map((Part, i) => (
                <Part key={`${id}-${i}`} />
              ))}
            </div>
          </div>
        ))}
      </main>

      <nav className="book-controls" aria-label="Storybook pages">
        <button type="button" onClick={() => flip(-1)} aria-label="Previous page" disabled={page <= 1}>
          ❮
        </button>
        <span aria-live="polite">
          <span className="sr-only">Page </span>
          {String(page).padStart(2, "0")} <span aria-hidden="true">/</span>
          <span className="sr-only"> of </span> {String(PAGES.length).padStart(2, "0")}
        </span>
        <button type="button" onClick={() => flip(1)} aria-label="Next page" disabled={page >= PAGES.length}>
          ❯
        </button>
      </nav>
    </div>
  );
}
