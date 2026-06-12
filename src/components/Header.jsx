import { useState } from "react";
import { nav, links } from "../data/content";

export default function Header({ theme, onToggleTheme, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start", inline: "start" });
  };

  const navLinks = (extraClass = "") =>
    nav.map((item) => (
      <a
        key={item.id}
        href={`#${item.id}`}
        onClick={(e) => handleNavClick(e, item.id)}
        className={`nav-link hover:text-pink-500 dark:hover:text-pink-300 transition ${
          activeSection === item.id ? "active" : ""
        } ${extraClass}`}
      >
        {item.label}
      </a>
    ));

  return (
    <header className="win">
      <div className="win-bar">
        <span>lorelai_raras.exe</span>
        <span className="win-btns" aria-hidden="true">— ▢ ✕</span>
      </div>
      <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src="./pfp.jpg"
            alt="Lorelai avatar"
            className="w-12 h-12 rounded-full border-2 border-pink-500 shadow-glow object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="font-gothic text-xl sm:text-2xl text-pink-500 dark:text-pink-400 tracking-wider leading-none truncate">
              Lorelai Mei Raras
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 truncate">
              Business System Analyst · she/her · GMT+8
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* full nav on desktop */}
          <nav className="hidden lg:flex gap-3 text-xs font-pixel text-gray-600 dark:text-gray-400 flex-wrap" aria-label="Sections">
            {navLinks()}
            <a href={links.resume} target="_blank" rel="noreferrer" className="nav-link hover:text-pink-500 dark:hover:text-pink-300 transition">
              Resume
            </a>
          </nav>

          <button
            onClick={onToggleTheme}
            className="text-sm border border-pink-500/40 rounded-full px-3 py-1.5 hover:bg-pink-500/10 transition text-gray-800 dark:text-gray-100"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? "✧" : "☾"}
          </button>

          {/* hamburger on mobile */}
          <button
            onClick={() => setMenuOpen((open) => !open)}
            className="lg:hidden text-base border border-pink-500/40 rounded-lg px-3 py-1.5 hover:bg-pink-500/10 transition text-gray-800 dark:text-gray-100"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Sections"
          className="lg:hidden border-t border-pink-500/20 px-5 py-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm font-pixel text-gray-600 dark:text-gray-400"
        >
          {navLinks()}
          <a
            href={links.resume}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
            className="nav-link hover:text-pink-500 dark:hover:text-pink-300 transition"
          >
            Resume
          </a>
        </nav>
      )}
    </header>
  );
}
