import { about, dividers, education, links } from "../data/content";
import SectionDivider from "./SectionDivider";
import useReveal from "../hooks/useReveal";

export default function About() {
  const ref = useReveal();
  return (
    <section id="about" ref={ref} aria-labelledby="about-title" className="mt-16">
      <h2 id="about-title" className="win-title">About Me</h2>
      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6">
        <div className="hover-card glass border border-pink-500/15 rounded-[2rem] p-6 sm:p-7 shadow-softpink">
          {about.paragraphs.map((para, i) => (
            <p key={i} className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-5">
              {para}
            </p>
          ))}
          <div className="rounded-2xl border border-pink-500/15 bg-white/40 dark:bg-black/25 p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-pink-700 dark:text-pink-300 mb-1">Education</p>
            <p className="text-gray-800 dark:text-gray-200">
              {education.degree}, <strong className="text-pink-700 dark:text-pink-300">{education.honors}</strong>
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {education.school} · {education.year}
            </p>
          </div>
        </div>

        <div className="hover-card glass border border-pink-500/15 rounded-[2rem] p-6 sm:p-7 shadow-softpink">
          <h3 className="text-pink-700 dark:text-pink-300 font-semibold text-lg mb-4">
            Off the Clock <span aria-hidden="true">☾</span>
          </h3>
          <dl className="space-y-4">
            {about.offTheClock.map((item) => (
              <div key={item.label} className="rounded-2xl border border-pink-500/15 bg-white/40 dark:bg-black/25 p-4">
                <dt className="text-xs uppercase tracking-[0.25em] text-pink-700 dark:text-pink-300 mb-2">{item.label}</dt>
                <dd className="text-gray-700 dark:text-gray-300">{item.value}</dd>
              </div>
            ))}
          </dl>
          <a href={links.garden} className="retro-link inline-flex items-center min-h-[44px] mt-2 text-sm">
            ❀ more in my digital garden
          </a>
        </div>
      </div>
      <SectionDivider symbol={dividers.about} />
    </section>
  );
}
