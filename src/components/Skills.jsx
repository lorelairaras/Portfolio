import { skillIcons, skillGroups, dividers } from "../data/content";
import SectionDivider from "./SectionDivider";
import useReveal from "../hooks/useReveal";

export default function Skills() {
  const ref = useReveal();
  return (
    <section id="skills" ref={ref} className="mt-16">
      <h2 className="win-title">
        Skills & Favorite Tools
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {skillIcons.map((icon) => (
          <div key={icon.label} className="tool-icon glass border border-pink-500/15 rounded-3xl p-5 text-center">
            <p className="text-2xl text-pink-500 dark:text-pink-300 mb-3 font-display" aria-hidden="true">
              {icon.symbol}
            </p>
            <p className="text-sm text-gray-800 dark:text-gray-200">{icon.label}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
        {skillGroups.map((group, i) => (
          <div
            key={group.title}
            className="hover-card glass border border-pink-500/15 rounded-[2rem] p-6 shadow-softpink animate-floaty"
            style={{ animationDelay: `${i * 0.6}s` }}
          >
            <h3 className="flex items-center gap-2 text-pink-600 dark:text-pink-300 font-gothic text-2xl mb-4">
              <span aria-hidden="true">{group.symbol}</span> {group.title}
            </h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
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
