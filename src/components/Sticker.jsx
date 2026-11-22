/** Draws one sticker (die-cut look from additions.css). Decorative — callers provide the accessible name. */
export default function Sticker({ sticker, className = "", tilt }) {
  if (!sticker) return null;
  return (
    <span
      aria-hidden="true"
      className={`sticker tone-${sticker.tone || "rose"} ${className}`}
      style={{ "--tilt": `${tilt ?? sticker.tilt ?? -6}deg` }}
    >
      {sticker.symbol}
    </span>
  );
}
