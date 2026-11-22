import { lazy, Suspense, useCallback, useEffect, useId, useRef, useState } from "react";
import SubpageShell from "../../components/SubpageShell";
import HiddenSticker from "../../components/HiddenSticker";
import { featuredEntries } from "../../data/guestbook";
import { links } from "../../data/content";
import { play } from "../../lib/sound";
import { storageAvailable } from "../../lib/storage";
import {
  KAOMOJI,
  LIMITS,
  addEntry,
  canAdd,
  loadEntries,
  validateName,
  makeDrawingEntry,
  makeMessageEntry,
  removeEntry,
  saveEntries,
} from "../../lib/guestbook";
import { PALETTE } from "./palette";

const DrawingBoard = lazy(() => import("./DrawingBoard"));

const fmt = (iso) =>
  iso ? new Date(`${iso}T00:00:00`).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "";

function Counter({ value }) {
  const digits = String(value).padStart(4, "0").split("");
  return (
    <span className="gb-counter" aria-label={`${value} entries`}>
      {digits.map((d, i) => (
        <span key={i} aria-hidden="true">{d}</span>
      ))}
    </span>
  );
}

function EntryCard({ entry, onDelete }) {
  return (
    <li className="glass hover-card rounded-[1.25rem] p-4 gb-entry">
      <div className="flex items-baseline justify-between gap-2 mb-2 flex-wrap">
        <p className="font-semibold text-pink-700 dark:text-pink-300">
          {entry.name}
          {entry.kind === "message" && entry.kaomoji && (
            <span className="ml-2 font-normal" aria-hidden="true">{entry.kaomoji}</span>
          )}
        </p>
        {entry.date && (
          <time dateTime={entry.date} className="text-xs text-gray-600 dark:text-gray-400">
            {fmt(entry.date)}
          </time>
        )}
      </div>
      {entry.kind === "message" ? (
        <p className="text-gray-800 dark:text-gray-200">{entry.text}</p>
      ) : (
        <figure>
          <img src={entry.image} alt={entry.alt || entry.caption || `A drawing by ${entry.name}`} loading="lazy" width="600" height="400" />
          {entry.caption && <figcaption className="text-sm text-gray-700 dark:text-gray-300 mt-2">{entry.caption}</figcaption>}
        </figure>
      )}
      {onDelete && (
        <div className="flex flex-wrap gap-2 mt-3">
          {entry.kind === "drawing" && (
            <a href={entry.image} download={`guestbook-drawing-${entry.date || "lr"}.png`} className="pill-btn">
              ⤓ Download
            </a>
          )}
          <button type="button" className="pill-btn" onClick={() => onDelete(entry.id)}>
            ✕ Delete<span className="sr-only"> entry by {entry.name}</span>
          </button>
        </div>
      )}
    </li>
  );
}

function Field({ label, error, hint, children, id }) {
  return (
    <div className="grid gap-1">
      <label htmlFor={id} className="gb-label">{label}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="text-xs text-gray-600 dark:text-gray-400">{hint}</p>}
      {error && <p id={`${id}-error`} className="gb-error">{error}</p>}
    </div>
  );
}

function WriteTab({ onSubmit }) {
  const uid = useId();
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [kaomoji, setKaomoji] = useState(null);
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(null);

  const build = () => {
    const { entry, errors: errs } = makeMessageEntry({ name, text, kaomoji });
    setErrors(errs);
    return { entry, errs };
  };

  const showPreview = () => {
    const { entry } = build();
    setPreview(entry);
    if (entry) play("select");
  };

  const submit = (e) => {
    e.preventDefault();
    const { entry, errs } = build();
    if (!entry) {
      // focus the first field that actually has an error (fresh result, not last render's state)
      document.getElementById(errs.name ? `${uid}-name` : `${uid}-text`)?.focus();
      return;
    }
    if (onSubmit(entry)) {
      setText("");
      setKaomoji(null);
      setPreview(null);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <Field id={`${uid}-name`} label="Display name *" error={errors.name} hint="A nickname is perfect — no email needed.">
        <input
          id={`${uid}-name`}
          className="gb-field"
          value={name}
          maxLength={LIMITS.name + 10}
          autoComplete="nickname"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${uid}-name-error` : `${uid}-name-hint`}
          onChange={(e) => setName(e.target.value)}
        />
      </Field>
      <Field id={`${uid}-text`} label="Message *" error={errors.text}>
        <textarea
          id={`${uid}-text`}
          className="gb-field gb-paper resize-y leading-[28px]"
          rows={4}
          value={text}
          maxLength={LIMITS.message + 40}
          aria-invalid={!!errors.text}
          aria-describedby={`${uid}-count${errors.text ? ` ${uid}-text-error` : ""}`}
          onChange={(e) => setText(e.target.value)}
        />
      </Field>
      <p id={`${uid}-count`} className={`text-xs -mt-3 ${text.length > LIMITS.message ? "gb-error" : "text-gray-600 dark:text-gray-400"}`}>
        {text.length} / {LIMITS.message}
      </p>

      <fieldset>
        <legend className="gb-label mb-2">Add a little face (optional)</legend>
        <div className="flex flex-wrap gap-2">
          {KAOMOJI.map((k) => (
            <button
              key={k}
              type="button"
              className="pill-btn"
              aria-pressed={kaomoji === k}
              onClick={() => setKaomoji(kaomoji === k ? null : k)}
            >
              {k}
            </button>
          ))}
        </div>
      </fieldset>

      {/* live region stays mounted so screen readers announce the preview when it appears */}
      <div aria-live="polite">
        {preview && (
          <>
            <p className="gb-label mb-2">Preview</p>
            <ul>
              <EntryCard entry={preview} />
            </ul>
          </>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" className="retro-btn retro-btn-ghost" onClick={showPreview}>
          ◎ Preview
        </button>
        <button type="submit" className="retro-btn">
          ✎ Sign the guestbook
        </button>
      </div>
    </form>
  );
}

function DrawTab({ onSubmit }) {
  const uid = useId();
  const board = useRef(null);
  const [name, setName] = useState("");
  const [caption, setCaption] = useState("");
  const [color, setColor] = useState(PALETTE[1].value);
  const [size, setSize] = useState(6);
  const [tool, setTool] = useState("brush");
  const [state, setState] = useState({ canUndo: false, canRedo: false, empty: true });
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(null);

  const onBoardChange = useCallback((s) => setState(s), []);

  const build = () => {
    if (!board.current || board.current.isEmpty()) {
      setErrors({ image: "Draw something first — even a tiny star counts." });
      return null;
    }
    const { entry, errors: errs } = makeDrawingEntry({ name, caption, image: board.current.toPNG() });
    setErrors(errs);
    return entry;
  };

  const submit = (e) => {
    e.preventDefault();
    const entry = build();
    if (!entry) {
      if (validateName(name).error) document.getElementById(`${uid}-name`)?.focus();
      return;
    }
    if (onSubmit(entry)) {
      board.current.clear();
      setCaption("");
      setPreview(null);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <div className="flex flex-wrap items-center gap-3" role="toolbar" aria-label="Drawing tools">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Colour">
          {PALETTE.map((c) => (
            <button
              key={c.value}
              type="button"
              className="gb-swatch"
              style={{ background: c.value }}
              aria-label={c.name}
              aria-pressed={tool === "brush" && color === c.value}
              onClick={() => {
                setColor(c.value);
                setTool("brush");
              }}
            />
          ))}
        </div>
        <button type="button" className="pill-btn" aria-pressed={tool === "eraser"} onClick={() => setTool(tool === "eraser" ? "brush" : "eraser")}>
          ⌫ Eraser
        </button>
        <label className="flex items-center gap-2 text-sm text-gray-800 dark:text-gray-200">
          <span className="gb-label">Brush</span>
          <input type="range" min="2" max="28" value={size} onChange={(e) => setSize(Number(e.target.value))} className="accent-pink-600 w-28 min-h-[44px]" aria-valuetext={`${size} pixels`} />
        </label>
      </div>

      <Suspense fallback={<div className="gb-canvas-wrap grid place-items-center text-gray-600" role="status">loading the drawing board…</div>}>
        <DrawingBoard ref={board} color={color} size={size} tool={tool} onChange={onBoardChange} />
      </Suspense>
      <p className="text-xs text-gray-600 dark:text-gray-400 -mt-2">
        Works with a mouse, finger, or stylus. Prefer typing? Use the Write tab instead.
      </p>
      {errors.image && <p className="gb-error" role="alert">{errors.image}</p>}

      <div className="flex flex-wrap gap-2">
        <button type="button" className="pill-btn" disabled={!state.canUndo} onClick={() => board.current?.undo()}>↶ Undo</button>
        <button type="button" className="pill-btn" disabled={!state.canRedo} onClick={() => board.current?.redo()}>↷ Redo</button>
        <button type="button" className="pill-btn" disabled={state.empty} onClick={() => board.current?.clear()}>✕ Clear</button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field id={`${uid}-name`} label="Display name *" error={errors.name}>
          <input id={`${uid}-name`} className="gb-field" value={name} autoComplete="nickname" aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field id={`${uid}-cap`} label="Caption (optional)">
          <input id={`${uid}-cap`} className="gb-field" value={caption} maxLength={80} onChange={(e) => setCaption(e.target.value)} />
        </Field>
      </div>

      <div aria-live="polite">
        {preview && (
          <>
            <p className="gb-label mb-2">Preview</p>
            <ul className="max-w-sm">
              <EntryCard entry={preview} />
            </ul>
          </>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" className="retro-btn retro-btn-ghost" onClick={() => setPreview(build())}>
          ◎ Preview
        </button>
        <button type="submit" className="retro-btn">✎ Pin my drawing</button>
      </div>
    </form>
  );
}

export default function GuestbookPage() {
  const [tab, setTab] = useState("write");
  const [mine, setMine] = useState(null); // null = loading
  const [status, setStatus] = useState(null); // { type: "ok" | "error", text }
  const [canStore] = useState(storageAvailable);
  const [drawOpened, setDrawOpened] = useState(false);

  useEffect(() => {
    document.title = "Guestbook — Lorelai Raras";
    setMine(loadEntries());
  }, []);

  useEffect(() => {
    if (tab === "draw") setDrawOpened(true);
  }, [tab]);

  const persist = (next, okText) => {
    const res = saveEntries(next);
    if (!res.ok) {
      if (res.error === "quota") {
        // nothing was saved — leave the list (and the visitor's form) untouched
        setStatus({ type: "error", text: "Your browser is out of space for the guestbook — delete an older entry and try again." });
        return false;
      }
      setStatus({
        type: "error",
        text: "Your browser isn’t letting this page save (private mode or blocked storage). Your entry shows below until you leave.",
      });
      setMine(next); // show it for this visit only
      return true;
    }
    setMine(next);
    setStatus({ type: "ok", text: okText });
    return true;
  };

  const submit = (entry) => {
    const check = canAdd(mine || [], entry);
    if (!check.ok) {
      setStatus({ type: "error", text: check.error });
      return false;
    }
    play("collect");
    return persist(addEntry(mine || [], entry), "Thank you for signing! ♡ Your entry is saved in this browser.");
  };

  const remove = (id) => {
    play("back");
    persist(removeEntry(mine || [], id), "Entry deleted.");
  };

  const tabs = [
    { id: "write", label: "✎ Write a message" },
    { id: "draw", label: "✐ Leave a drawing" },
  ];

  const onTabKey = (e, i) => {
    const target = {
      ArrowRight: (i + 1) % tabs.length,
      ArrowLeft: (i + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    const next = tabs[target];
    setTab(next.id);
    document.getElementById(`gb-tab-${next.id}`)?.focus();
  };

  const total = featuredEntries.length + (mine?.length || 0);

  return (
    <SubpageShell current="guestbook" windowTitle="guestbook.exe">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="font-gothic text-4xl sm:text-5xl text-gradient leading-tight flex items-center gap-2">
            Guestbook <HiddenSticker id="wink" />
          </h1>
          <p className="text-gray-700 dark:text-gray-300 mt-2 max-w-2xl">
            Leave a note or a doodle! <span aria-hidden="true">꒰ᐢ. .ᐢ꒱</span>
          </p>
        </div>
        <p className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
          visitors’ marks: <Counter value={total} />
        </p>
      </div>

      <div className="rounded-2xl border border-dashed border-pink-500/40 p-4 mb-6 text-sm text-gray-800 dark:text-gray-200">
        <strong className="text-pink-700 dark:text-pink-300">How this guestbook works:</strong> there’s no server, so nothing you
        write is sent anywhere or seen by other visitors. Your entries stay in <em>your</em> browser. Want me to see it?{" "}
        <a className="retro-link" href={`mailto:${links.email}?subject=Guestbook%20note`}>Email it to me</a>{" "}
        (attach your downloaded drawing) and I might pin it to the featured wall.
      </div>

      {!canStore && (
        <p role="alert" className="gb-error mb-4">
          Your browser is blocking storage, so entries will disappear when you leave this page.
        </p>
      )}

      <section className="win mb-10" aria-labelledby="gb-sign-title">
        <div className="win-bar">
          <span id="gb-sign-title">sign_my_guestbook.txt</span>
          <span className="win-btns" aria-hidden="true">— ▢ ✕</span>
        </div>
        <div className="p-4 sm:p-6">
          <div role="tablist" aria-label="Entry type" className="seg mb-5">
            {tabs.map((t, i) => (
              <button
                key={t.id}
                id={`gb-tab-${t.id}`}
                role="tab"
                type="button"
                className="seg-btn"
                aria-selected={tab === t.id}
                aria-controls={`gb-panel-${t.id}`}
                tabIndex={tab === t.id ? 0 : -1}
                onKeyDown={(e) => onTabKey(e, i)}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          {/* both panels stay mounted so switching tabs never loses a half-written note or drawing */}
          <div id="gb-panel-write" role="tabpanel" aria-labelledby="gb-tab-write" hidden={tab !== "write"}>
            <WriteTab onSubmit={submit} />
          </div>
          <div id="gb-panel-draw" role="tabpanel" aria-labelledby="gb-tab-draw" hidden={tab !== "draw"}>
            {/* the board (and its chunk) loads the first time someone opens this tab */}
            {(tab === "draw" || drawOpened) && <DrawTab onSubmit={submit} />}
          </div>
          <p role="status" className={`mt-4 text-sm min-h-[1.25rem] ${status?.type === "error" ? "gb-error" : "text-green-700 dark:text-green-400"}`}>
            {status?.text}
          </p>
        </div>
      </section>

      <section aria-labelledby="gb-mine-title" className="mb-10">
        <h2 id="gb-mine-title" className="win-title">Your Entries</h2>
        <p className="text-sm text-gray-700 dark:text-gray-400 mb-4">Only you can see these — they live in this browser.</p>
        {mine === null ? (
          <p role="status" className="text-gray-600">loading…</p>
        ) : mine.length === 0 ? (
          <p className="text-gray-700 dark:text-gray-300">Nothing here yet — the page is waiting for you. <span aria-hidden="true">(˶ᵔ ᵕ ᵔ˶)</span></p>
        ) : (
          <ul className="grid sm:grid-cols-2 gap-4">
            {mine.map((e) => (
              <EntryCard key={e.id} entry={e} onDelete={remove} />
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="gb-featured-title">
        <h2 id="gb-featured-title" className="win-title">Featured Wall</h2>
        <p className="text-sm text-gray-700 dark:text-gray-400 mb-4">Notes and doodles I’ve pinned up.</p>
        {featuredEntries.length === 0 ? (
          <p className="text-gray-700 dark:text-gray-300">No pinned entries yet.</p>
        ) : (
          <ul className="grid sm:grid-cols-2 gap-4">
            {featuredEntries.map((e) => (
              <EntryCard key={e.id} entry={e} />
            ))}
          </ul>
        )}
      </section>
    </SubpageShell>
  );
}
