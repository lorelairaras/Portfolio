import { projects, dividers } from "../data/content";
import SectionDivider from "./SectionDivider";
import useReveal from "../hooks/useReveal";

export default function Projects() {
  const ref = useReveal();
  return (
    <section id="projects" ref={ref} className="mt-16">
      <h2 className="win-title">Projects</h2>
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {projects.map((project) => (
          <article key={project.title} className="hover-card glass border border-pink-500/15 rounded-[2rem] p-6 shadow-softpink">
            <div className="flex items-center justify-between gap-4 mb-1">
              <h3 className="text-pink-600 dark:text-pink-300 font-gothic text-2xl">
                <span aria-hidden="true">{project.symbol}</span> {project.title}
              </h3>
              <span className="px-3 py-1 bg-pink-500/15 text-pink-700 dark:text-pink-200 rounded-full text-xs uppercase tracking-wider border border-pink-500/20 whitespace-nowrap">
                {project.status}
              </span>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-500 mb-3">{project.org}</p>
            {project.shot && (
              <div className="shot-frame">
                <div className="shot-bar" aria-hidden="true">
                  <span>{project.org}</span>
                  <span>— ▢ ✕</span>
                </div>
                <img src={project.shot} alt={`${project.title} screenshot`} loading="lazy" />
              </div>
            )}
            <p className="text-gray-700 dark:text-gray-300 mb-3">{project.description}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{project.detail}</p>
            <div className="flex flex-wrap gap-2 text-sm mb-1">
              {project.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-pink-500/10 dark:bg-black/30 border border-pink-500/15">
                  {tag}
                </span>
              ))}
            </div>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-3 text-sm text-pink-600 dark:text-pink-300 hover:text-pink-700 dark:hover:text-white transition underline underline-offset-4"
              >
                ✦ View {project.link.includes("github.com") ? "source" : "live"}
              </a>
            )}
          </article>
        ))}
      </div>
      <SectionDivider symbol={dividers.projects} />
    </section>
  );
}
