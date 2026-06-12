import { workflow, workflowIntro, workflowPrinciples, dividers } from "../data/content";
import SectionDivider from "./SectionDivider";
import useReveal from "../hooks/useReveal";

export default function Workflow() {
  const ref = useReveal();
  return (
    <section id="workflow" ref={ref} className="mt-16">
      <h2 className="win-title">How I Work</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-3xl">{workflowIntro}</p>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {workflow.map((step) => (
          <div key={step.step} className="hover-card glass rounded-[1.25rem] p-6 shadow-softpink flex flex-col">
            <p className="font-pixel text-pink-600 dark:text-pink-300 text-xs tracking-[0.25em] mb-2">{step.step}</p>
            <h3 className="text-xl text-gray-900 dark:text-gray-100 mb-1">{step.title}</h3>
            <p className="text-sm text-pink-700 dark:text-pink-200 mb-3 italic">{step.text}</p>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              {step.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="text-pink-500 dark:text-pink-400 shrink-0" aria-hidden="true">✧</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-6 text-center font-pixel text-xs text-pink-600/80 dark:text-pink-300/80 leading-relaxed">
        {workflowPrinciples.map((principle, i) => (
          <span key={principle}>
            {principle}
            {i < workflowPrinciples.length - 1 && <span aria-hidden="true"> ✦ </span>}
          </span>
        ))}
      </p>

      <SectionDivider symbol={dividers.workflow} />
    </section>
  );
}
