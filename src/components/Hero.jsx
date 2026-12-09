import { useState } from "react";
import { hero, links, dividers, profile } from "../data/content";
import SectionDivider from "./SectionDivider";
import HiddenSticker from "./HiddenSticker";
import useReveal from "../hooks/useReveal";
import goToSection from "../lib/goToSection";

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
    setTimeout(() => setCopyState(null), 2500);
  };

  return (
    <section
      id="hero"
      ref={ref}
      aria-labelledby="hero-name"
      className="mt-10 relative hero-grid rounded-[2rem] border border-pink-500/15 glass p-6 sm:p-8 md:p-12 shadow-softpink overflow-hidden"
    >
      <div className="absolute top-10 right-10 hidden md:block animate-floaty" aria-hidden="true">
        <div className="w-28 h-28 rounded-full bg-pink-500/10 blur-2xl" />
      </div>

      <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-10 items-center">
        <div className="space-y-6 min-w-0">
          {/* badges repeat the header's role line, so phones skip them to keep the buttons in view */}
          <div className="hidden sm:flex flex-wrap gap-2">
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
            <p className="text-pink-700 dark:text-pink-300 uppercase tracking-[0.4em] text-xs mb-3">{hero.greeting}</p>
            <div className="flex items-start gap-1">
              <h1 id="hero-name" className="font-gothic text-4xl sm:text-5xl md:text-7xl leading-none text-gradient break-words">
                {hero.name}
              </h1>
              <HiddenSticker id="star" />
            </div>
            <p className="mt-4 text-base sm:text-lg md:text-2xl text-gray-700 dark:text-gray-300 max-w-2xl leading-relaxed">
              {hero.tagline.map((part, i) =>
                part.highlight ? (
                  <span key={i} className="text-pink-700 dark:text-pink-300 font-semibold">
                    {part.text}
                  </span>
                ) : (
                  <span key={i}>{part.text}</span>
                )
              )}
            </p>
          </div>

          {/* resume, projects and contact — what most visitors came for — kept near the top */}
          <div>
            <div className="hero-cta flex flex-wrap gap-3 sm:gap-4">
              <a href={links.resume} className="cta-primary">
                ✦ View Resume
              </a>
              <a
                href="#projects"
                className="cta-secondary"
                onClick={(e) => {
                  if (goToSection("projects")) e.preventDefault();
                }}
              >
                ☾ See my projects
              </a>
              <a
                href={`mailto:${links.email}?subject=Hello%20from%20your%20portfolio`}
                className="cta-secondary"
              >
                ♡ Email me
              </a>
              <button type="button" onClick={copyEmail} className="cta-secondary">
                ⎘ Copy email
              </button>
            </div>
            <p
              role="status"
              className={`min-h-[1.5rem] mt-2 text-sm ${
                copyState === "fail" ? "text-red-700 dark:text-red-400" : "text-green-700 dark:text-green-400"
              }`}
            >
              {copyState === "ok" && "Email copied to clipboard!"}
              {copyState === "fail" && `Couldn’t copy — it’s ${links.email}`}
            </p>
          </div>

          <ul className="flex flex-wrap gap-3" aria-label="What I do">
            {hero.chips.map((chip) => (
              <li
                key={chip}
                className="px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-700 dark:text-pink-200 text-sm"
              >
                {chip}
              </li>
            ))}
          </ul>

          <div className="grid sm:grid-cols-2 gap-4 text-sm text-gray-700 dark:text-gray-400 max-w-2xl">
            <div className="rounded-2xl border border-pink-500/15 bg-white/40 dark:bg-black/20 p-4">
              <p className="text-pink-700 dark:text-pink-300 mb-1">Open to</p>
              <p>{hero.openTo}</p>
            </div>
            <div className="rounded-2xl border border-pink-500/15 bg-white/40 dark:bg-black/20 p-4">
              <p className="text-pink-700 dark:text-pink-300 mb-1">Interested in</p>
              <p>{hero.interestedIn}</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[2rem] border border-pink-500/20 bg-gradient-to-b from-pink-500/10 to-transparent p-4 sm:p-6 shadow-softpink">
            <img
              src={profile.photo}
              srcSet={`${profile.avatar} 320w, ${profile.photo} 800w`}
              sizes="(min-width: 1024px) 400px, 90vw"
              alt="Portrait of Lorelai Raras"
              width="800"
              height="800"
              fetchpriority="high"
              className="w-full aspect-square sm:aspect-auto sm:h-[380px] object-cover object-top rounded-[1.5rem] border border-pink-500/20 shadow-glow"
            />
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              {hero.facts.map((fact) => (
                <div key={fact.label} className="rounded-2xl bg-white/40 dark:bg-black/30 border border-pink-500/15 p-3 sm:p-4 min-w-0">
                  <dt className="text-pink-700 dark:text-pink-300">{fact.label}</dt>
                  <dd className="text-gray-700 dark:text-gray-300 mt-1 break-words">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <SectionDivider symbol={dividers.hero} className="mt-10" />
    </section>
  );
}
