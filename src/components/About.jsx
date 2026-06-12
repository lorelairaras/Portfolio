import { about, dividers } from "../data/content";
import SectionDivider from "./SectionDivider";
import useReveal from "../hooks/useReveal";

const renderRich = (parts) =>
  parts.map((part, i) =>
    part.strong ? (
      <strong key={i} className="text-pink-600 dark:text-pink-300">
        {part.text}
      </strong>
    ) : (
      <span key={i}>{part.text}</span>
    )
  );

export default function About() {
  const ref = useReveal();
  return (
    <section id="about" ref={ref} className="mt-16">
      <h2 className="win-title">About Me</h2>
      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6">
        <div className="hover-card glass border border-pink-500/15 rounded-[2rem] p-7 shadow-softpink">
          {about.paragraphs.map((para, i) => (
            <p
              key={i}
              className={`text-gray-700 dark:text-gray-300 text-lg leading-relaxed ${
                i < about.paragraphs.length - 1 ? "mb-5" : ""
              }`}
            >
              {renderRich(para)}
            </p>
          ))}
        </div>

        <div className="hover-card glass border border-pink-500/15 rounded-[2rem] p-7 shadow-softpink">
          <h3 className="text-pink-600 dark:text-pink-300 font-semibold text-lg mb-4">
            Off the Clock
          </h3>
          <div className="space-y-4">
            {about.obsessions.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-pink-500/15 bg-white/40 dark:bg-black/25 p-4"
              >
                <p className="text-xs uppercase tracking-[0.25em] text-pink-600 dark:text-pink-300 mb-2">
                  {item.label}
                </p>
                <p className="text-gray-700 dark:text-gray-300">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <SectionDivider symbol={dividers.about} />
    </section>
  );
}
