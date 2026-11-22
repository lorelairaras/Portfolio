import { useEffect, useState } from "react";
import { collect, getFound } from "../lib/stickers";
import { stickers } from "../data/stickers";
import Sticker from "./Sticker";

/**
 * A small collectible sticker stuck somewhere on the page. Clicking it
 * "peels" it off into the visitor's sticker book (see the playground),
 * leaving a faint outline behind. It's a real button, so it works with
 * keyboard and screen readers too.
 */
export default function HiddenSticker({ id, className = "" }) {
  const sticker = stickers.find((s) => s.id === id);
  const [found, setFound] = useState(() => getFound().includes(id));
  const [toast, setToast] = useState(false);

  // the toast stays until dismissed (it contains a link, so no auto-timeout); Escape closes it
  useEffect(() => {
    if (!toast) return;
    const onKey = (e) => e.key === "Escape" && setToast(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toast]);

  if (!sticker) return null;

  const onClick = () => {
    if (collect(id)) {
      setFound(true);
      setToast(true);
    }
  };

  return (
    <span className={`hidden-sticker-wrap ${className}`}>
      <button
        type="button"
        onClick={onClick}
        className={`hidden-sticker ${found ? "is-found" : ""}`}
        aria-label={found ? `${sticker.name} sticker (already in your sticker book)` : `${sticker.name} sticker — peel it off to collect it`}
        title={found ? "already in your sticker book" : "peel me off!"}
      >
        <Sticker sticker={sticker} />
      </button>
      <span role="status" className="sticker-toast-region">
        {toast && (
          <span className="sticker-toast">
            <Sticker sticker={sticker} className="shrink-0" />
            <span>
              {sticker.name} sticker collected —{" "}
              <a className="retro-link" href="./playground.html">see your sticker book</a>
            </span>
            <button type="button" className="sticker-toast-close" onClick={() => setToast(false)} aria-label="Dismiss">
              <span aria-hidden="true">✕</span>
            </button>
          </span>
        )}
      </span>
    </span>
  );
}
