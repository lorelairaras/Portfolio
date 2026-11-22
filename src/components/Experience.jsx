import { experience, education } from "../data/content";
import useReveal from "../hooks/useReveal";

/** Experience as a vertical timeline — newest first, ending at education. */
export default function Experience() {
  const ref = useReveal();
  return (
    <section id="experience" ref={ref} aria-labelledby="experience-title" className="mt-16">
      <h2 id="experience-title" className="win-title">Experience</h2>
      <ol className="timeline">
        {experience.map((job, i) => (
          <li key={`${job.company}-${job.role}`} className="timeline-item">
            <span className={`timeline-dot ${i === 0 ? "is-current" : ""}`} aria-hidden="true" />
            <article className="hover-card glass border border-pink-500/15 rounded-[2rem] p-6 sm:p-7 shadow-softpink">
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-4">
                <div className="min-w-0">
                  <h3 className="text-xl sm:text-2xl text-pink-700 dark:text-pink-300 font-semibold">{job.role}</h3>
                  <p className="text-gray-700 dark:text-gray-300">
                    {job.company}{" "}
                    <span className="text-gray-600 dark:text-gray-400 text-sm">
                      ({job.companyNote}) · {job.meta}
                    </span>
                  </p>
                </div>
                <span className="px-4 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-800 dark:text-pink-200 text-sm whitespace-nowrap self-start">
                  {job.period}
                </span>
              </div>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-[0.95rem] leading-relaxed">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span className="text-pink-500 dark:text-pink-400 shrink-0" aria-hidden="true">✧</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
        <li className="timeline-item">
          <span className="timeline-dot is-edu" aria-hidden="true" />
          <div className="rounded-[1.5rem] border border-dashed border-pink-500/30 p-5 text-gray-700 dark:text-gray-300">
            <p className="font-pixel text-xs text-pink-700 dark:text-pink-300 mb-1">{education.year} · where it started</p>
            <p>
              {education.degree}, {education.honors} — {education.school}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{education.note}</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
