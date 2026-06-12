import { useEffect, useRef } from "react";

const TRAIL_MARKS = ["✕", "+", "✕", "·"];

/**
 * Grunge cursor follower: a hand-sketched ring that drifts after the
 * (pixel-art) cursor with jitter and slow rotation, leaving scratch marks.
 * Decorative only — pointer-events: none, hidden on touch / reduced motion.
 */
export default function CursorFX() {
  const ringRef = useRef(null);
  const trailRefs = useRef([]);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 769px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isDesktop || reduced) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let angle = 0;
    let raf;

    const trails = trailRefs.current.filter(Boolean);
    const trailPositions = trails.map(() => ({ x: mouseX, y: mouseY }));

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      angle += 0.4 + Math.abs(mouseX - ringX) * 0.02;

      const jx = (Math.random() - 0.5) * 2.4;
      const jy = (Math.random() - 0.5) * 2.4;

      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate(${ringX + jx}px, ${ringY + jy}px) translate(-50%, -50%) rotate(${angle}deg)`;
      }

      let prevX = mouseX;
      let prevY = mouseY;
      trailPositions.forEach((pos, i) => {
        const easing = Math.max(0.07, 0.2 - i * 0.03);
        pos.x += (prevX - pos.x) * easing;
        pos.y += (prevY - pos.y) * easing;
        const el = trails[i];
        el.style.transform =
          `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%) rotate(${angle * (i % 2 ? -1 : 1)}deg)`;
        el.style.opacity = `${Math.max(0.1, 0.5 - i * 0.12)}`;
        prevX = pos.x;
        prevY = pos.y;
      });

      raf = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="cursor-ring" ref={ringRef} aria-hidden="true">
        {/* two rough, overlapping strokes read as a scribbled circle */}
        <svg viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeLinecap="round">
          <path
            d="M30 5 C45 3 56 14 55 29 C54 45 43 56 28 55 C13 54 4 43 5 28 C6 14 16 7 30 5 Z"
            strokeWidth="1.6"
            strokeDasharray="7 5 2 4"
          />
          <path
            d="M31 9 C43 8 52 17 51 29 C50 42 41 51 29 51 C17 51 9 42 9 29 C9 18 19 10 31 9 Z"
            strokeWidth="1"
            strokeDasharray="3 6 9 4"
            opacity="0.55"
          />
          <path d="M53 12 l4 -4 M8 50 l-4 4 M51 47 l5 5" strokeWidth="1.2" opacity="0.7" />
        </svg>
      </div>
      {TRAIL_MARKS.map((mark, i) => (
        <span
          key={i}
          className="cursor-trail"
          aria-hidden="true"
          ref={(el) => (trailRefs.current[i] = el)}
        >
          {mark}
        </span>
      ))}
    </>
  );
}
