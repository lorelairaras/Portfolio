import { links, profile } from "../data/content";
import HiddenSticker from "./HiddenSticker";

// Little 88×31-style web buttons, drawn with CSS (no images to load).
const BUTTONS = [
  { top: "made with", bottom: "♡ + react", tone: "rose" },
  { top: "no", bottom: "cookies", tone: "mint" },
  { top: "sign my", bottom: "guestbook", tone: "sky", href: links.guestbook },
  { top: "best viewed", bottom: "any size", tone: "lilac" },
];

export default function Footer() {
  return (
    <footer className="border-t border-pink-500/15 text-center py-8 text-sm text-gray-700 dark:text-gray-400">
      <ul className="flex flex-wrap justify-center gap-2 mb-5" aria-label="Site badges">
        {BUTTONS.map((b) => {
          const inner = (
            <>
              <span>{b.top}</span>
              <span>{b.bottom}</span>
            </>
          );
          return (
            <li key={b.bottom}>
              {b.href ? (
                <a href={b.href} className={`web-button tone-${b.tone}`}>
                  {inner}
                </a>
              ) : (
                <span className={`web-button tone-${b.tone}`}>{inner}</span>
              )}
            </li>
          );
        })}
      </ul>
      <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-4 gap-y-2 mb-3">
        <a className="retro-link" href={links.home}>Home</a>
        <a className="retro-link" href={links.resume}>Resume</a>
        <a className="retro-link" href={links.garden}>Garden</a>
        <a className="retro-link" href={links.guestbook}>Guestbook</a>
        <a className="retro-link" href={links.playground}>Playground</a>
      </nav>
      <p className="flex items-center justify-center gap-1">
        © {new Date().getFullYear()} {profile.name} <HiddenSticker id="heart" />
      </p>
    </footer>
  );
}
