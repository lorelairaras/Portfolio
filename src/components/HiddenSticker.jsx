import { useEffect, useState } from "react";
import { collect, getFound } from "../lib/stickers";
import { stickers } from "../data/stickers";

/**
 * A small sparkle that gives the visitor a collectible sticker.
 * It's a real button (keyboard + screen-reader reachable) but visually quiet.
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
        aria-label={found ? `${sticker.name} sticker (already collected)` : "A small sparkle — click to collect a sticker"}
        title={found ? "collected ✓" : "✦"}
      >
        <span aria-hidden="true">✦</span>
      </button>
      <span role="status" className="sticker-toast-region">
        {toast && (
          <span className="sticker-toast">
            <span>
              sticker found: {sticker.symbol} {sticker.name} —{" "}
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
