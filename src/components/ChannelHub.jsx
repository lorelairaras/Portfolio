import { useEffect, useState } from "react";
import { links } from "../data/content";
import { featuredEntries } from "../data/guestbook";
import { garden } from "../data/garden";
import { play } from "../lib/sound";
import HiddenSticker from "./HiddenSticker";

// Channel tiles: `section` scrolls within the storybook, `href` opens a page.
const CHANNELS = [
  { label: "About Me", section: "about", art: "꒰ᐢ. .ᐢ꒱", tone: "rose" },
  { label: "Experience", section: "experience", art: "▤", tone: "sky" },
  { label: "Projects", section: "projects", art: "✧", tone: "lilac" },
  { label: "Resume", href: links.resume, art: "✦", tone: "rose" },
  { label: "Skills", section: "skills", art: "⟡", tone: "mint" },
  { label: "Digital Garden", href: links.garden, art: "❀", tone: "mint" },
  { label: "Guestbook", href: links.guestbook, art: "✎", tone: "sky" },
  { label: "Playground", href: links.playground, art: "☆", tone: "lilac" },
];

const fmtTime = (d) => d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
const fmtDate = (d) => d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="hub-clock" role="img" aria-label={`Your local time: ${fmtTime(now)}, ${fmtDate(now)}`}>
      <span className="hub-clock-time" aria-hidden="true">{fmtTime(now)}</span>
      <span className="hub-clock-date" aria-hidden="true">{fmtDate(now)}</span>
    </div>
  );
}

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start", inline: "start" });
  const heading = el.querySelector("h2, h1");
  if (heading) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
};

/** A friendly channel-style menu: rounded tiles, a clock bar, and a guestbook mail button. */
export default function ChannelHub() {
  const latest = garden.sections[0]?.items[0];
  return (
    <section id="menu" aria-labelledby="menu-title" className="mt-16">
      <h2 id="menu-title" className="win-title">Channel Menu</h2>
      <div className="hub">
        <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 px-1">
          Pick a channel — or just keep scrolling through the book. <span aria-hidden="true">(˶ᵔ ᵕ ᵔ˶)</span>
        </p>
        <ul className="hub-grid">
          {CHANNELS.map((ch) => (
            <li key={ch.label}>
              <a
                href={ch.href || `#${ch.section}`}
                className={`hub-tile tone-${ch.tone}`}
                onMouseEnter={() => play("hover")}
                onClick={(e) => {
                  play("select");
                  if (ch.section) {
                    e.preventDefault();
                    scrollTo(ch.section);
                  }
                }}
              >
                <span className="hub-tile-art" aria-hidden="true">{ch.art}</span>
                <span className="hub-tile-label">{ch.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="hub-bar">
          <a href={links.home} className="hub-round" aria-label="Back to the top" onClick={(e) => { e.preventDefault(); play("back"); scrollTo("hero"); }}>
            <span aria-hidden="true">⌂</span>
          </a>
          <div className="hub-bar-center">
            <Clock />
            {latest && (
              <p className="hub-now">
                <span className="font-pixel text-[0.65rem] text-pink-700 dark:text-pink-300">now:</span> {latest.value}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <HiddenSticker id="moon" />
            <a href={links.guestbook} className="hub-round hub-mail" aria-label={`Guestbook — ${featuredEntries.length} featured ${featuredEntries.length === 1 ? "note" : "notes"}`} onClick={() => play("select")}>
              <span aria-hidden="true">✉</span>
              <span className="hub-badge" aria-hidden="true">{featuredEntries.length}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
