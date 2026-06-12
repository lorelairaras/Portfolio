import { experience } from "../data/content";
import useReveal from "../hooks/useReveal";

export default function Experience() {
  const ref = useReveal();
  return (
    <section id="experience" ref={ref} className="mt-16">
      <h2 className="win-title">Experience</h2>
      <div className="space-y-6">
        {experience.map((job) => (
          <article
            key={job.company}
            className="hover-card glass border border-pink-500/15 rounded-[2rem] p-7 shadow-softpink"
          >
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-4">
              <div>
                <h3 className="text-2xl text-pink-600 dark:text-pink-300 font-semibold">{job.role}</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  {job.company} <span className="text-gray-500 dark:text-gray-500">· {job.meta}</span>
                </p>
              </div>
              <span className="px-4 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-700 dark:text-pink-200 text-sm whitespace-nowrap self-start">
                {job.period}
              </span>
            </div>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-[0.95rem] leading-relaxed">
              {job.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-pink-500 dark:text-pink-400 shrink-0" aria-hidden="true">
                    ✧
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
