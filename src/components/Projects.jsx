import { useState } from "react";
import { projects, dividers, links, evidenceLabels } from "../data/content";
import SectionDivider from "./SectionDivider";
import useReveal from "../hooks/useReveal";
import { play } from "../lib/sound";

function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);
  const detailId = `project-detail-${index}`;
  const evidence = evidenceLabels[project.evidence];
  return (
    <article className="project-card hover-card glass rounded-[2rem] p-6 shadow-softpink flex flex-col">
      <div className="flex items-start justify-between gap-3 mb-1 flex-wrap">
        <h3 className="text-pink-700 dark:text-pink-300 font-gothic text-2xl">
          <span aria-hidden="true">{project.symbol}</span> {project.title}
        </h3>
        <span className="px-3 py-1 bg-pink-500/15 text-pink-800 dark:text-pink-200 rounded-full text-xs uppercase tracking-wider border border-pink-500/20">
          {project.status}
        </span>
      </div>
      {evidence && (
        <p className="mb-2">
          <span className={`evidence-tag evidence-${project.evidence}`}>
            <span className="sr-only">How finished it is: </span>
            {evidence.label}
          </span>
        </p>
      )}
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
        <span className="font-pixel text-[0.65rem] text-pink-700 dark:text-pink-300">my role:</span> {project.role}
        {project.org && <> · {project.org}</>}
      </p>

      {project.shot && (
        <div className="shot-frame">
          <div className="shot-bar" aria-hidden="true">
            <span>{project.title}</span>
            <span>— ▢ ✕</span>
          </div>
          <img src={project.shot} alt={`${project.title} screenshot`} loading="lazy" />
        </div>
      )}

      <p className="text-gray-700 dark:text-gray-300 mb-3">{project.description}</p>

      <div id={detailId} hidden={!open} className="project-detail">
        <p className="text-sm text-gray-700 dark:text-gray-400 mb-4">{project.detail}</p>
      </div>

      <ul className="flex flex-wrap gap-2 text-sm mb-4" aria-label="Skills and technologies">
        {project.tags.map((tag) => (
          <li key={tag} className="px-3 py-1 rounded-full bg-pink-500/10 dark:bg-black/30 border border-pink-500/15">
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-2 items-center">
        <button
          type="button"
          className="pill-btn"
          aria-expanded={open}
          aria-controls={detailId}
          onClick={() => {
            setOpen((o) => !o);
            play(open ? "back" : "select");
          }}
        >
          {open ? "− less" : "+ more about it"}
        </button>
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="pill-btn">
            ✦ live demo<span className="sr-only"> of {project.title} (opens in a new tab)</span>
          </a>
        )}
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noreferrer" className="pill-btn">
            ⌥ GitHub<span className="sr-only"> for {project.title} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const ref = useReveal();
  return (
    <section id="projects" ref={ref} aria-labelledby="projects-title" className="mt-16">
      <h2 id="projects-title" className="win-title">Projects</h2>
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
      <h3 id="evidence-legend-title" className="font-pixel text-xs text-pink-700 dark:text-pink-300 mb-2">
        What the labels mean
      </h3>
      <dl className="evidence-legend text-sm text-gray-700 dark:text-gray-400 mb-4" aria-labelledby="evidence-legend-title">
        {Object.entries(evidenceLabels).map(([key, e]) => (
          <div key={key} className="flex items-center gap-2">
            <dt className={`evidence-tag evidence-${key}`}>{e.label}</dt>
            <dd>{e.text}</dd>
          </div>
        ))}
      </dl>
      <p className="text-sm text-gray-700 dark:text-gray-400">
        Want something smaller and sillier? Try the{" "}
        <a className="retro-link" href={links.playground}>sticker playground</a>{" "}
        <span aria-hidden="true">(｡•̀ᴗ-)✧</span>
      </p>
      <SectionDivider symbol={dividers.projects} />
    </section>
  );
}
