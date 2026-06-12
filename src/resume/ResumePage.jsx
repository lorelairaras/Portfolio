import { links, experience, skillGroups, certifications, education, hero } from "../data/content";
import { SigilDivider } from "../components/Sigil";

function Window({ title, children }) {
  return (
    <section className="win mb-8">
      <div className="win-bar">
        <span>{title}</span>
        <span className="win-btns" aria-hidden="true">— ▢ ✕</span>
      </div>
      <div className="p-6">{children}</div>
    </section>
  );
}

export default function ResumePage() {
  return (
    <div className="min-h-screen text-gray-900 dark:text-gray-100">
      <div className="container mx-auto max-w-4xl px-6 py-10">
        <div className="no-print flex items-center justify-between mb-6 flex-wrap gap-3">
          <a href="./index.html" className="retro-link">⟵ back to portfolio</a>
          <span className="flex gap-3 flex-wrap">
            <button type="button" onClick={() => window.print()} className="retro-btn">
              ⎙ Print
            </button>
            <a href={links.resumePdf} download className="retro-btn">
              ✦ Download PDF
            </a>
          </span>
        </div>

        <Window title="lorelai_raras.resume">
          <div className="flex items-center gap-5 flex-wrap">
            <img
              src="./pfp.jpg"
              alt="Lorelai Raras"
              className="w-20 h-20 rounded-full border-2 border-pink-500 shadow-glow object-cover"
            />
            <div>
              <h1 className="font-gothic text-4xl text-gradient">Lorelai Mei Raras</h1>
              <p className="text-gray-700 dark:text-gray-300">Business System Analyst</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                <a className="retro-link" href={`mailto:${links.email}`}>{links.email}</a>
                {" · "}
                <a className="retro-link" href={links.github} target="_blank" rel="noreferrer">github.com/lorelairaras</a>
                {" · "}
                <a className="retro-link" href={links.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/lorelai-raras</a>
              </p>
            </div>
          </div>
        </Window>

        <Window title="experience.log">
          {experience.map((job) => (
            <article key={job.company}>
              <div className="flex flex-wrap justify-between gap-2 mb-3">
                <div>
                  <h2 className="text-xl font-semibold text-pink-600 dark:text-pink-300">{job.role}</h2>
                  <p className="text-gray-700 dark:text-gray-300">
                    {job.company} <span className="text-gray-500">· {job.meta}</span>
                  </p>
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">{job.period}</span>
              </div>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                {job.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-pink-500 shrink-0" aria-hidden="true">✧</span>
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Window>

        <Window title="skills.sys">
          <div className="grid sm:grid-cols-3 gap-6">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h2 className="text-pink-600 dark:text-pink-300 font-semibold mb-2">
                  <span aria-hidden="true">{group.symbol}</span> {group.title}
                </h2>
                <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Window>

        <Window title={`certifications.db — ${certifications.groups.reduce((a, g) => a + g.items.length, 0)} records`}>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
            {certifications.groups.map((group) => (
              <div key={group.title}>
                <h2 className="text-pink-600 dark:text-pink-300 font-semibold mb-2">✧ {group.title}</h2>
                <ul className="space-y-1 text-sm">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <a href={item.url} target="_blank" rel="noreferrer" className="retro-link">
                        {item.name}
                      </a>{" "}
                      <span className="text-xs text-gray-500">· {item.issued}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Window>

        <Window title="education.rec">
          <div className="flex flex-wrap justify-between gap-2">
            <div>
              <h2 className="text-xl font-semibold text-pink-600 dark:text-pink-300">{education.degree}</h2>
              <p className="text-gray-700 dark:text-gray-300">{education.school}</p>
              <p className="text-sm text-pink-600 dark:text-pink-300 mt-1">✦ {education.honors}</p>
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">{education.year}</span>
          </div>
        </Window>

        <div className="no-print text-pink-400/80 flex justify-center my-8">
          <SigilDivider className="w-64" />
        </div>

        <p className="text-center text-sm text-gray-600 dark:text-gray-500 pb-8">
          {hero.openTo} — <a className="retro-link" href={`mailto:${links.email}`}>{links.email}</a>
        </p>
      </div>
    </div>
  );
}
