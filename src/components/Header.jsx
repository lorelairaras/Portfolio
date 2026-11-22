import { useEffect, useState } from "react";
import { nav, pages, profile, links } from "../data/content";
import SoundToggle from "./SoundToggle";
import { play } from "../lib/sound";

export default function Header({ theme, onToggleTheme, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    play("select");
    const el = document.getElementById(id);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start", inline: "start" });
    // move focus for keyboard / screen-reader users without a second scroll jump
    const heading = el.querySelector("h2, h1");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
  };

  const sectionLinks = (extraClass = "") =>
    nav.map((item) => (
      <a
        key={item.id}
        href={`#${item.id}`}
        onClick={(e) => handleNavClick(e, item.id)}
        aria-current={activeSection === item.id ? "true" : undefined}
        className={`nav-link hover:text-pink-500 dark:hover:text-pink-300 transition ${
          activeSection === item.id ? "active" : ""
        } ${extraClass}`}
      >
        {item.label}
      </a>
    ));

  const pageLinks = (extraClass = "") =>
    pages.map((p) => (
      <a
        key={p.href}
        href={p.href}
        onClick={() => setMenuOpen(false)}
        className={`nav-link nav-page hover:text-pink-500 dark:hover:text-pink-300 transition ${extraClass}`}
      >
        {p.label}
      </a>
    ));

  return (
    <header className="win">
      <div className="win-bar">
        <span>lorelai_raras.exe</span>
        <span className="win-btns" aria-hidden="true">— ▢ ✕</span>
      </div>
      <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3">
        <a href="#hero" onClick={(e) => handleNavClick(e, "hero")} className="flex items-center gap-3 min-w-0 xl:min-w-[13rem] rounded-lg">
          <img
            src={profile.avatar}
            alt=""
            width="48"
            height="48"
            className="w-12 h-12 rounded-full border-2 border-pink-500 shadow-glow object-cover shrink-0"
          />
          <span className="min-w-0 block">
            <span className="block font-gothic text-xl sm:text-2xl text-pink-500 dark:text-pink-400 tracking-wider leading-none truncate">
              {profile.name}
            </span>
            <span className="block text-xs text-gray-600 dark:text-gray-400 mt-1 truncate">
              {profile.role} · {profile.pronouns} · {profile.timezone}
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* full nav on desktop */}
          <nav className="hidden xl:flex items-center gap-3 text-xs font-pixel text-gray-700 dark:text-gray-400" aria-label="Sections">
            {sectionLinks()}
            <span aria-hidden="true" className="text-pink-500/50">|</span>
            <a href={pages[0].href} className="nav-link nav-page hover:text-pink-500 dark:hover:text-pink-300 transition">
              {pages[0].label}
            </a>
          </nav>

          <SoundToggle />
          <button
            type="button"
            onClick={onToggleTheme}
            className="icon-btn"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            <span aria-hidden="true">{theme === "dark" ? "✧" : "☾"}</span>
          </button>

          {/* menu: all sections + pages (always available; the desktop bar only fits sections) */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="icon-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Site"
          className="border-t border-pink-500/20 px-5 py-4 grid grid-cols-2 sm:grid-cols-4 gap-x-4 text-sm font-pixel text-gray-700 dark:text-gray-300"
        >
          {sectionLinks("menu-link")}
          {pageLinks("menu-link")}
          <a href={links.playground} onClick={() => setMenuOpen(false)} className="nav-link menu-link hover:text-pink-500 dark:hover:text-pink-300 transition">
            Playground
          </a>
        </nav>
      )}
    </header>
  );
}
