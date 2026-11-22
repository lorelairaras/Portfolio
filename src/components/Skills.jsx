import { skillIcons, skillGroups, dividers } from "../data/content";
import SectionDivider from "./SectionDivider";
import useReveal from "../hooks/useReveal";

export default function Skills() {
  const ref = useReveal();
  const working = skillGroups.filter((g) => !g.learning);
  const learning = skillGroups.filter((g) => g.learning);

  return (
    <section id="skills" ref={ref} aria-labelledby="skills-title" className="mt-16">
      <h2 id="skills-title" className="win-title">Skills & Favorite Tools</h2>

      <ul className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 mb-8" aria-label="Tools I use most">
        {skillIcons.map((icon) => (
          <li key={icon.label} className="tool-icon glass border border-pink-500/15 rounded-3xl p-4 sm:p-5 text-center">
            <p className="text-2xl text-pink-600 dark:text-pink-300 mb-2 font-display" aria-hidden="true">
              {icon.symbol}
            </p>
            <p className="text-sm text-gray-800 dark:text-gray-200">{icon.label}</p>
          </li>
        ))}
      </ul>

      <p className="text-sm text-gray-700 dark:text-gray-400 mb-4">
        <span className="legend-swatch" aria-hidden="true" /> what I use at work
        <span className="legend-swatch is-learning ml-4" aria-hidden="true" /> what I’m still learning
      </p>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {[...working, ...learning].map((group, i) => (
          <div
            key={group.title}
            className={`hover-card glass rounded-[2rem] p-6 shadow-softpink animate-floaty ${group.learning ? "skill-learning" : ""}`}
            style={{ animationDelay: `${i * 0.6}s` }}
          >
            <h3 className="flex items-center gap-2 text-pink-700 dark:text-pink-300 font-semibold text-xl mb-1">
              <span aria-hidden="true">{group.symbol}</span> {group.title}
            </h3>
            <p className="font-pixel text-[0.65rem] text-gray-600 dark:text-gray-400 mb-3">
              {group.learning ? "in progress" : "used professionally"}
            </p>
            <ul className="space-y-1.5 text-gray-700 dark:text-gray-300">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <SectionDivider symbol={dividers.skills} />
    </section>
  );
}
