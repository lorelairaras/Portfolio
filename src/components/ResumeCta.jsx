import { links } from "../data/content";
import useReveal from "../hooks/useReveal";

export default function ResumeCta() {
  const ref = useReveal();
  return (
    <section id="resume-cta" ref={ref} className="mt-16">
      <div className="hover-card glass border border-pink-500/20 rounded-[2rem] p-8 shadow-softpink flex flex-col lg:flex-row items-center justify-between gap-6">
        <div>
          <p className="text-pink-600 dark:text-pink-300 uppercase tracking-[0.25em] text-xs mb-2">Resume</p>
          <h2 className="text-2xl md:text-3xl text-gray-900 dark:text-gray-100 mb-2">
            Want a closer look at my experience and skills?
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            View my resume for my background in business systems, development, documentation, and creative support work.
          </p>
        </div>
        <a
          href={links.resume}
          target="_blank"
          rel="noreferrer"
          className="px-6 py-3 bg-pink-500 hover:bg-pink-700 text-white rounded-full transition shadow-glow flex items-center gap-2 whitespace-nowrap"
        >
          ✦ Open Resume
        </a>
      </div>
    </section>
  );
}
