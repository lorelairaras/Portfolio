import { useState } from "react";
import { hero, links, dividers } from "../data/content";
import SectionDivider from "./SectionDivider";
import useReveal from "../hooks/useReveal";

export default function Hero() {
  const ref = useReveal();
  const [copyState, setCopyState] = useState(null); // null | "ok" | "fail"

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopyState("ok");
    } catch {
      setCopyState("fail");
    }
    setTimeout(() => setCopyState(null), 2000);
  };

  return (
    <section
      id="hero"
      ref={ref}
      className="mt-10 relative hero-grid rounded-[2rem] border border-pink-500/15 glass p-8 md:p-12 shadow-softpink overflow-hidden"
    >
      <div className="absolute top-10 right-10 hidden md:block animate-floaty" aria-hidden="true">
        <div className="w-28 h-28 rounded-full bg-pink-500/10 blur-2xl" />
      </div>

      <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-10 items-center">
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {hero.badges.map((badge) => (
              <span
                key={badge}
                className="badge-glow px-4 py-1 rounded-full border border-pink-500/25 text-xs uppercase tracking-[0.2em] text-pink-700 dark:text-pink-200"
              >
                {badge}
              </span>
            ))}
          </div>

          <div>
            <p className="text-pink-600 dark:text-pink-300 uppercase tracking-[0.4em] text-xs mb-3">
              {hero.greeting}
            </p>
            <h1 className="font-gothic text-5xl md:text-7xl leading-none text-gradient">{hero.name}</h1>
            <p className="mt-4 text-lg md:text-2xl text-gray-700 dark:text-gray-300 max-w-2xl leading-relaxed">
              {hero.tagline.map((part, i) =>
                part.highlight ? (
                  <span key={i} className="text-pink-600 dark:text-pink-300 font-semibold">
                    {part.text}
                  </span>
                ) : (
                  <span key={i}>{part.text}</span>
                )
              )}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {hero.chips.map((chip) => (
              <span
                key={chip}
                className="px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-700 dark:text-pink-200 text-sm"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400 max-w-2xl">
            <div className="rounded-2xl border border-pink-500/15 bg-white/40 dark:bg-black/20 p-4">
              <p className="text-pink-600 dark:text-pink-300 mb-1">Open to</p>
              <p>{hero.openTo}</p>
            </div>
            <div className="rounded-2xl border border-pink-500/15 bg-white/40 dark:bg-black/20 p-4">
              <p className="text-pink-600 dark:text-pink-300 mb-1">Interested in</p>
              <p>{hero.interestedIn}</p>
            </div>
          </div>

          <div className="hero-cta flex flex-wrap gap-4">
            <a
              href={`mailto:${links.email}?subject=Hiring Inquiry`}
              className="px-6 py-3 bg-pink-500 hover:bg-pink-700 text-white rounded-full transition shadow-glow flex items-center gap-2 animate-pulseGlow"
            >
              ♡ Let’s Work Together
            </a>
            <button
              onClick={copyEmail}
              className="px-6 py-3 border border-pink-500/40 text-gray-900 dark:text-gray-100 rounded-full hover:bg-pink-500/10 transition flex items-center gap-2"
            >
              ⎘ Copy Email
            </button>
            <a
              href={links.resume}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 border border-pink-500/40 text-gray-900 dark:text-gray-100 rounded-full hover:bg-pink-500/10 transition flex items-center gap-2"
            >
              ✦ View Resume
            </a>
          </div>

          <p
            role="status"
            className={`${copyState ? "" : "invisible"} ${
              copyState === "fail"
                ? "text-red-600 dark:text-red-400"
                : "text-green-600 dark:text-green-400"
            }`}
          >
            {copyState === "fail" ? "Could not copy email." : "Email copied to clipboard!"}
          </p>
        </div>

        <div className="relative">
          <div className="rounded-[2rem] border border-pink-500/20 bg-gradient-to-b from-pink-500/10 to-transparent p-6 shadow-softpink">
            <img
              src="./pfp.jpg"
              alt="Lorelai portrait"
              className="w-full h-[380px] object-cover rounded-[1.5rem] border border-pink-500/20 shadow-glow"
            />
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              {hero.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl bg-white/40 dark:bg-black/30 border border-pink-500/15 p-4"
                >
                  <p className="text-pink-600 dark:text-pink-300">{fact.label}</p>
                  <p className="text-gray-700 dark:text-gray-300 mt-1">{fact.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <SectionDivider symbol={dividers.hero} className="mt-10" />
    </section>
  );
}
