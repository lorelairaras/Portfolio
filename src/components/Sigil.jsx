/**
 * Cyber-sigilism ornament — angular thorn strokes with a neon glow.
 * Decorative only (aria-hidden). Color follows currentColor.
 */
export function SigilDivider({ className = "", style }) {
  return (
    <svg
      viewBox="0 0 320 36"
      style={style}
      className={`sigil ${className}`}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 18 H78 l10 -7 14 11 9 -13 11 16 8 -9" />
      <path d="M318 18 H242 l-10 -7 -14 11 -9 -13 -11 16 -8 -9" />
      <path d="M141 18 l9 -14 10 14 -10 14 z" />
      <path d="M160 4 v-3 M160 32 v3" transform="translate(-10 0)" />
      <path d="M126 18 h8 M186 18 h8" />
      <path d="M150 8 l-7 -6 M150 28 l-7 6 M170 8 l7 -6 M170 28 l7 6" transform="translate(-10 0)" />
    </svg>
  );
}

export function SigilCorner({ className = "", flip = false }) {
  return (
    <svg
      viewBox="0 0 90 90"
      className={`sigil ${className}`}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 86 V38 l8 -9 -6 -8 9 -12 7 5" />
      <path d="M4 86 H52 l9 -8 8 6 12 -9 -5 -7" />
      <path d="M22 70 l14 -14 M30 74 l9 -9" />
      <path d="M14 52 l6 6 M40 24 l6 6" />
    </svg>
  );
}
