import { links, profile } from "../data/content";
import useTheme from "../hooks/useTheme";
import BackgroundFX from "./BackgroundFX";
import CursorFX from "./CursorFX";
import SoundToggle from "./SoundToggle";
import Footer from "./Footer";
import { play } from "../lib/sound";

const PAGE_LINKS = [
  { key: "resume", href: links.resume, label: "Resume" },
  { key: "garden", href: links.garden, label: "Garden" },
  { key: "guestbook", href: links.guestbook, label: "Guestbook" },
  { key: "playground", href: links.playground, label: "Playground" },
];

/**
 * Shared frame for the standalone pages (resume, garden, guestbook,
 * playground): a window-chrome header with a way back home, page links,
 * theme + sound toggles, and the site footer.
 */
export default function SubpageShell({ current, windowTitle, maxWidth = "max-w-5xl", children }) {
  const { theme, toggle } = useTheme();

  return (
    <div className="min-h-screen text-gray-900 dark:text-gray-100 overflow-x-hidden">
      <a href="#main" className="skip-link">Skip to content</a>
      <CursorFX />
      <BackgroundFX />

      <div className={`container mx-auto ${maxWidth} px-4 sm:px-6 pt-4 no-print`}>
        <header className="win">
          <div className="win-bar">
            <span>{windowTitle}</span>
            <span className="win-btns" aria-hidden="true">— ▢ ✕</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3">
            <a href={links.home} className="back-link" onClick={() => play("back")}>
              <img src={profile.avatar} alt="" width="36" height="36" className="w-9 h-9 rounded-full border-2 border-pink-500 object-cover" />
              <span>
                <span aria-hidden="true">⟵ </span>back to portfolio
              </span>
            </a>
            <div className="flex items-center gap-2">
              <SoundToggle />
              <button
                type="button"
                onClick={toggle}
                className="icon-btn"
                aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              >
                <span aria-hidden="true">{theme === "dark" ? "✧" : "☾"}</span>
              </button>
            </div>
          </div>
          <nav aria-label="Pages" className="subpage-tabs">
            {PAGE_LINKS.map((p) => (
              <a key={p.key} href={p.href} aria-current={current === p.key ? "page" : undefined} className="subpage-tab">
                {p.label}
              </a>
            ))}
          </nav>
        </header>
      </div>

      <main id="main" tabIndex={-1} className={`container mx-auto ${maxWidth} px-4 sm:px-6 py-8`}>
        {children}
      </main>

      <div className={`container mx-auto ${maxWidth} px-4 sm:px-6 no-print`}>
        <Footer />
      </div>
    </div>
  );
}
