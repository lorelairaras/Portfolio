import { certifications, dividers } from "../data/content";
import SectionDivider from "./SectionDivider";
import useReveal from "../hooks/useReveal";

export default function Certifications() {
  const ref = useReveal();
  return (
    <section id="certifications" ref={ref} aria-labelledby="certs-title" className="mt-16">
      <h2 id="certs-title" className="win-title">Certifications</h2>
      <p className="text-gray-700 dark:text-gray-400 mb-6">{certifications.summary}</p>

      {/* items-start keeps collapsed cards hugging their content */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5 items-start">
        {certifications.groups.map((group, i) => (
          <details key={group.title} open={i === 0} className="cert-card hover-card glass rounded-[1rem] p-5 sm:p-6 shadow-softpink h-fit">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-3 text-pink-700 dark:text-pink-300 font-semibold select-none min-h-[44px]">
              <span className="flex items-center gap-2 min-w-0">
                <span className="det-arrow shrink-0" aria-hidden="true">❯</span>
                <span>{group.title}</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-xs shrink-0">
                {group.items.length}
                <span className="sr-only"> courses</span>
              </span>
            </summary>
            <ul className="mt-4 space-y-2.5 text-sm">
              {group.items.map((item) => (
                <li key={item.name} className="leading-relaxed">
                  {item.url ? (
                    <a href={item.url} target="_blank" rel="noreferrer" className="retro-link">
                      {item.name}
                      <span className="sr-only"> (verified credential, opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="text-gray-800 dark:text-gray-200">{item.name}</span>
                  )}{" "}
                  <span className="text-xs text-gray-600 dark:text-gray-400 whitespace-nowrap">· {item.issued}</span>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
      <SectionDivider symbol={dividers.certifications} />
    </section>
  );
}
