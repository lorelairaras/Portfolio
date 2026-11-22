import { links } from "../data/content";
import useReveal from "../hooks/useReveal";

export default function ResumeCta() {
  const ref = useReveal();
  return (
    <section id="resume-cta" ref={ref} aria-labelledby="resume-cta-title" className="mt-16">
      <div className="hover-card glass border border-pink-500/20 rounded-[2rem] p-6 sm:p-8 shadow-softpink flex flex-col lg:flex-row items-center justify-between gap-6">
        <div>
          <p className="text-pink-700 dark:text-pink-300 uppercase tracking-[0.25em] text-xs mb-2">Resume</p>
          <h2 id="resume-cta-title" className="text-2xl md:text-3xl text-gray-900 dark:text-gray-100 mb-2">
            Want a closer look at my experience and skills?
          </h2>
          <p className="text-gray-700 dark:text-gray-400">Read it right here on the site, or grab the PDF.</p>
        </div>
        <div className="flex flex-wrap gap-3 justify-center">
          <a href={links.resume} className="cta-primary whitespace-nowrap">
            ✦ Open Resume
          </a>
          <a href={links.resumePdf} download className="cta-secondary whitespace-nowrap">
            ⤓ Download PDF
          </a>
        </div>
      </div>
    </section>
  );
}
