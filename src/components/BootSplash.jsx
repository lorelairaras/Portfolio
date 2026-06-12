import { useEffect, useState } from "react";
import { animate } from "animejs";

/**
 * One-second retro boot screen, shown once per browser session.
 * Skipped entirely for reduced-motion users.
 */
export default function BootSplash() {
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return !reduced && !sessionStorage.getItem("booted");
  });

  useEffect(() => {
    if (!show) return;
    sessionStorage.setItem("booted", "1");

    animate(".boot-bar-fill", {
      width: ["0%", "100%"],
      duration: 900,
      ease: "inOutQuad",
    });
    animate(".boot-splash", {
      opacity: [1, 0],
      delay: 1050,
      duration: 280,
      ease: "outQuad",
      onComplete: () => setShow(false),
    });
  }, [show]);

  if (!show) return null;

  return (
    <div className="boot-splash" role="status" aria-label="Loading">
      <div className="win w-[min(420px,90vw)]">
        <div className="win-bar">
          <span>boot.sys</span>
          <span className="win-btns" aria-hidden="true">— ▢ ✕</span>
        </div>
        <div className="p-6 font-pixel text-sm text-pink-600 dark:text-pink-300">
          <p className="mb-4">loading lorelai_raras.exe…</p>
          <div className="boot-bar">
            <div className="boot-bar-fill" />
          </div>
          <p className="mt-3 text-xs text-gray-500">✦ systems · creativity · clarity ✦</p>
        </div>
      </div>
    </div>
  );
}
