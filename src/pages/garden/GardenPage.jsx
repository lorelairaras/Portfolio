import { useEffect } from "react";
import { garden } from "../../data/garden";
import { changelog } from "../../data/changelog";
import SubpageShell from "../../components/SubpageShell";
import HiddenSticker from "../../components/HiddenSticker";

const SHOW_PLACEHOLDERS = import.meta.env.DEV;

const fmt = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });

function NoteCard({ section, index }) {
  const items = section.items.filter((i) => i.value || SHOW_PLACEHOLDERS);
  if (!items.length && !section.note) return null;
  return (
    <section aria-labelledby={`g-${section.id}`} className={`garden-note tilt-${index % 4}`}>
      <span className="garden-tape" aria-hidden="true" />
      <h2 id={`g-${section.id}`} className="font-pixel text-sm text-pink-700 dark:text-pink-300 mb-3">
        <span aria-hidden="true">{section.symbol}</span> {section.title}
      </h2>
      {section.note && <p className="text-sm text-gray-700 dark:text-gray-400 mb-3">{section.note}</p>}
      {items.length > 0 && (
        <dl className="space-y-2">
          {items.map((item) => (
            <div key={item.label}>
              <dt className="text-xs uppercase tracking-[0.2em] text-gray-600 dark:text-gray-400">{item.label}</dt>
              <dd className={item.value ? "text-gray-800 dark:text-gray-200" : "garden-placeholder"}>
                {item.value || "✎ fill me in (src/data/garden.js) — hidden on the live site"}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

export default function GardenPage() {
  useEffect(() => {
    document.title = "Digital Garden — Lorelai Raras";
  }, []);

  return (
    <SubpageShell current="garden" windowTitle="digital_garden.txt">
      <div className="mb-8">
        <h1 className="font-gothic text-4xl sm:text-5xl text-gradient leading-tight flex items-center gap-2">
          Digital Garden <HiddenSticker id="bunny" />
        </h1>
        <p className="text-gray-700 dark:text-gray-300 mt-2 max-w-2xl">{garden.intro}</p>
        {garden.lastUpdated && (
          <p className="font-pixel text-xs text-pink-700 dark:text-pink-300 mt-3">
            last watered: <time dateTime={garden.lastUpdated}>{fmt(garden.lastUpdated)}</time>
          </p>
        )}
      </div>

      <div className="garden-board">
        {garden.sections.map((section, i) => (
          <NoteCard key={section.id} section={section} index={i} />
        ))}

        <section aria-labelledby="g-outside" className="garden-note garden-wide tilt-1">
          <span className="garden-tape" aria-hidden="true" />
          <h2 id="g-outside" className="font-pixel text-sm text-pink-700 dark:text-pink-300 mb-3">
            <span aria-hidden="true">{garden.outside.symbol}</span> {garden.outside.title}
          </h2>
          <ul className="flex flex-wrap gap-2">
            {garden.outside.tags.map((tag) => (
              <li key={tag} className="garden-tag">{tag}</li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="changelog-title" className="mt-12">
        <h2 id="changelog-title" className="win-title">Site Changelog</h2>
        <ol className="space-y-4">
          {changelog.map((entry) => (
            <li key={entry.version} className="glass hover-card rounded-[1.25rem] p-5">
              <p className="font-pixel text-xs text-pink-700 dark:text-pink-300 mb-2">
                v{entry.version} · <time dateTime={entry.date}>{fmt(entry.date)}</time>
              </p>
              <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                {entry.notes.map((n) => (
                  <li key={n} className="flex gap-2">
                    <span className="text-pink-600 shrink-0" aria-hidden="true">✧</span>
                    {n}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
    </SubpageShell>
  );
}
