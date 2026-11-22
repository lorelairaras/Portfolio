import { useEffect, useState } from "react";
import { links, experience, skillGroups, certifications, education, profile, projects, about } from "../data/content";
import SubpageShell from "../components/SubpageShell";
import HiddenSticker from "../components/HiddenSticker";

// Inline PDF works on desktop browsers. Android Chrome can't render PDFs
// inline at all, and iOS/iPadOS Safari only shows a static first page, so on
// touch-first devices (phones and tablets) we lead with the text version +
// open/download instead.
function canShowPdfInline() {
  if (typeof navigator === "undefined") return false;
  const touchFirst = window.matchMedia("(pointer: coarse)").matches;
  // iPadOS reports a Mac user agent; touch points give it away
  const iPadOS = /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
  if (touchFirst || iPadOS) return false;
  return navigator.pdfViewerEnabled !== false;
}

function Window({ title, children }) {
  return (
    <section className="win mb-6" aria-label={title}>
      <div className="win-bar">
        <span aria-hidden="true">{title}</span>
        <span className="win-btns" aria-hidden="true">— ▢ ✕</span>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

function TextResume() {
  const tms = projects.find((p) => p.title === "Ticket Monitoring System");
  return (
    <div className="resume-text">
      <Window title="lorelai_raras.resume">
        <div className="flex items-center gap-5 flex-wrap">
          <img src={profile.avatar} alt="" width="80" height="80" className="w-20 h-20 rounded-full border-2 border-pink-500 shadow-glow object-cover no-print" />
          <div className="min-w-0">
            <h2 className="font-gothic text-3xl sm:text-4xl text-gradient">{profile.name}</h2>
            <p className="text-gray-800 dark:text-gray-300">
              {profile.role} · {profile.location}
            </p>
            <p className="text-sm text-gray-700 dark:text-gray-400 mt-1 break-words">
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
        <h3 className="sr-only">Professional experience</h3>
        <div className="space-y-6">
          {experience.map((job) => (
            <article key={job.role}>
              <div className="flex flex-wrap justify-between gap-2 mb-2">
                <div>
                  <h4 className="text-lg font-semibold text-pink-700 dark:text-pink-300">{job.role}</h4>
                  <p className="text-gray-800 dark:text-gray-300">
                    {job.company} <span className="text-gray-600 dark:text-gray-400">({job.companyNote}) · {job.meta}</span>
                  </p>
                </div>
                <span className="text-sm text-gray-700 dark:text-gray-400">{job.period}</span>
              </div>
              <ul className="space-y-1.5 text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                {job.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="text-pink-600 shrink-0" aria-hidden="true">✧</span>
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Window>

      <Window title="education.rec">
        <h3 className="sr-only">Education</h3>
        <div className="flex flex-wrap justify-between gap-2">
          <div>
            <h4 className="text-lg font-semibold text-pink-700 dark:text-pink-300">{education.degree}, {education.honors}</h4>
            <p className="text-gray-800 dark:text-gray-300">{education.school} · {education.location}</p>
            <p className="text-sm text-gray-700 dark:text-gray-400 mt-1">{education.note}</p>
          </div>
          <span className="text-sm text-gray-700 dark:text-gray-400">{education.year}</span>
        </div>
        {tms && (
          <div className="mt-4">
            <h4 className="font-semibold text-gray-900 dark:text-gray-100">Academic project — {tms.title}</h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">{tms.role}. {tms.detail}</p>
          </div>
        )}
      </Window>

      <Window title="skills.sys">
        <h3 className="sr-only">Skills</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h4 className="text-pink-700 dark:text-pink-300 font-semibold mb-1">
                {group.title}
                {group.learning && <span className="font-normal text-xs text-gray-600 dark:text-gray-400"> (in progress)</span>}
              </h4>
              <ul className="space-y-0.5 text-sm text-gray-700 dark:text-gray-300">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Window>

      <Window title={`certifications.db — ${certifications.total} records`}>
        <h3 className="sr-only">Certifications and courses</h3>
        <p className="text-sm text-gray-700 dark:text-gray-400 mb-4">Google / Coursera coursework · 2026</p>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
          {certifications.groups.map((group) => (
            <div key={group.title}>
              <h4 className="text-pink-700 dark:text-pink-300 font-semibold mb-1">{group.title}</h4>
              <ul className="space-y-1 text-sm">
                {group.items.map((item) => (
                  <li key={item.name}>
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noreferrer" className="retro-link">{item.name}</a>
                    ) : (
                      <span className="text-gray-800 dark:text-gray-200">{item.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Window>

      <Window title="interests.txt">
        <h3 className="sr-only">Interests</h3>
        <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
          {about.offTheClock
            .filter((i) => i.label !== "Currently learning")
            .map((i) => (
              <li key={i.label}>
                <strong className="text-pink-700 dark:text-pink-300">{i.label}:</strong> {i.value}
              </li>
            ))}
        </ul>
      </Window>
    </div>
  );
}

export default function ResumePage() {
  const [inline] = useState(canShowPdfInline);
  const [view, setView] = useState(inline ? "pdf" : "text");

  useEffect(() => {
    document.title = "Resume — Lorelai Mei Raras";
  }, []);

  return (
    <SubpageShell current="resume" windowTitle="resume_viewer.exe">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="font-gothic text-4xl sm:text-5xl text-gradient leading-tight">Resume</h1>
          <p className="text-gray-700 dark:text-gray-300 mt-1 flex items-center gap-1">
            {profile.name} · {profile.role} <HiddenSticker id="sprout" />
          </p>
        </div>
        <div className="flex flex-wrap gap-3 no-print">
          <a href={links.resumePdf} download="LorelaiRaras-Resume.pdf" className="retro-btn">
            ⤓ Download PDF
          </a>
          <a href={links.resumePdf} target="_blank" rel="noreferrer" className="retro-btn retro-btn-ghost">
            ↗ Open PDF<span className="sr-only"> in a new tab</span>
          </a>
          {view === "text" && (
            <button type="button" onClick={() => window.print()} className="retro-btn retro-btn-ghost">
              ⎙ Print
            </button>
          )}
        </div>
      </div>

      <div className="seg no-print mb-6" role="group" aria-label="Resume view">
        <button type="button" aria-pressed={view === "pdf"} onClick={() => setView("pdf")} className="seg-btn">
          PDF
        </button>
        <button type="button" aria-pressed={view === "text"} onClick={() => setView("text")} className="seg-btn">
          Text version
        </button>
      </div>

      {view === "pdf" ? (
        inline ? (
          <div className="win">
            <div className="win-bar">
              <span>LorelaiRaras-Resume.pdf</span>
              <span className="win-btns" aria-hidden="true">— ▢ ✕</span>
            </div>
            <object data={`${links.resumePdf}#view=FitH`} type="application/pdf" className="pdf-frame" aria-label="Resume PDF">
              <div className="p-6 text-gray-800 dark:text-gray-200">
                <p className="mb-4">Your browser can’t show the PDF here.</p>
                <a href={links.resumePdf} download className="retro-btn">⤓ Download the PDF</a>
              </div>
            </object>
          </div>
        ) : (
          <div className="win">
            <div className="win-bar">
              <span>LorelaiRaras-Resume.pdf</span>
              <span className="win-btns" aria-hidden="true">— ▢ ✕</span>
            </div>
            <div className="p-6 text-gray-800 dark:text-gray-200">
              <p className="mb-2">PDFs don’t display well inside the page on this device.</p>
              <p className="mb-5 text-sm text-gray-700 dark:text-gray-400">
                Open it in your phone’s PDF viewer, download it, or read the text version — same content.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={links.resumePdf} target="_blank" rel="noreferrer" className="retro-btn">↗ Open PDF</a>
                <a href={links.resumePdf} download className="retro-btn retro-btn-ghost">⤓ Download</a>
                <button type="button" onClick={() => setView("text")} className="retro-btn retro-btn-ghost">
                  ☰ Text version
                </button>
              </div>
            </div>
          </div>
        )
      ) : (
        <TextResume />
      )}

      <p className="text-center text-sm text-gray-700 dark:text-gray-400 mt-8">
        Open to {profile.role.toLowerCase()} and delivery roles —{" "}
        <a className="retro-link" href={`mailto:${links.email}`}>{links.email}</a>
      </p>
    </SubpageShell>
  );
}
