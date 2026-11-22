import { useEffect, useRef, useState } from "react";
import SubpageShell from "../../components/SubpageShell";
import { stickers } from "../../data/stickers";
import { getBoard, getFound, onFound, saveBoard } from "../../lib/stickers";
import { play } from "../../lib/sound";
import Sticker from "../../components/Sticker";

const byId = Object.fromEntries(stickers.map((s) => [s.id, s]));
const uid = () => Math.random().toString(36).slice(2, 10);
const clamp = (n) => Math.min(0.96, Math.max(0.04, n));

/** Corkboard: place collected stickers, drag them (mouse/touch/pen) or nudge with arrow keys. */
function StickerBoard({ found }) {
  const boardRef = useRef(null);
  const drag = useRef(null);
  const [pieces, setPieces] = useState(getBoard);
  const [selected, setSelected] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    saveBoard(pieces);
  }, [pieces]);

  const add = (id) => {
    const piece = { uid: uid(), id, x: 0.3 + Math.random() * 0.4, y: 0.3 + Math.random() * 0.4, r: Math.round(Math.random() * 20 - 10) };
    setPieces((p) => [...p, piece].slice(-40));
    setSelected(piece.uid);
    setMsg(`${byId[id].name} placed. Drag it, or use the arrow keys to move it.`);
    play("select");
  };

  const move = (key, x, y) => setPieces((p) => p.map((pc) => (pc.uid === key ? { ...pc, x: clamp(x), y: clamp(y) } : pc)));

  const onPointerDown = (e, piece) => {
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch {
      /* dragging still works without capture */
    }
    drag.current = { key: piece.uid, id: e.pointerId };
    setSelected(piece.uid);
  };

  const onPointerMove = (e) => {
    if (!drag.current || drag.current.id !== e.pointerId) return;
    const rect = boardRef.current.getBoundingClientRect();
    move(drag.current.key, (e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height);
  };

  const onPointerUp = (e) => {
    if (drag.current?.id === e.pointerId) drag.current = null;
  };

  const onKeyDown = (e, piece) => {
    const step = e.shiftKey ? 0.08 : 0.02;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (d) {
      e.preventDefault();
      move(piece.uid, piece.x + d[0], piece.y + d[1]);
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      setPieces((p) => p.filter((pc) => pc.uid !== piece.uid));
      setMsg(`${byId[piece.id].name} removed.`);
      play("back");
    }
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Add a sticker to the board">
        {found.length === 0 ? (
          <p className="text-sm text-gray-700 dark:text-gray-300">Find a sticker first, then it’ll show up here to place.</p>
        ) : (
          found.map((id) => (
            <button key={id} type="button" className="pill-btn" onClick={() => add(id)}>
              + {byId[id].symbol}
              <span className="sr-only"> add {byId[id].name}</span>
            </button>
          ))
        )}
        {pieces.length > 0 && (
          <button type="button" className="pill-btn" onClick={() => { setPieces([]); setMsg("Board cleared."); play("back"); }}>
            ✕ Clear board
          </button>
        )}
      </div>

      <div ref={boardRef} className="sticker-board" onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} aria-label="Sticker corkboard">
        {pieces.map((piece) => (
          <button
            key={piece.uid}
            type="button"
            className={`sticker-piece ${selected === piece.uid ? "is-selected" : ""}`}
            style={{
              left: `${piece.x * 100}%`,
              top: `${piece.y * 100}%`,
              transform: `translate(-50%, -50%)${selected === piece.uid ? " scale(1.1)" : ""}`,
              zIndex: selected === piece.uid ? 2 : 1,
            }}
            aria-label={`${byId[piece.id].name} sticker. Arrow keys move it, Delete removes it.`}
            onPointerDown={(e) => onPointerDown(e, piece)}
            onKeyDown={(e) => onKeyDown(e, piece)}
            onFocus={() => setSelected(piece.uid)}
          >
            <Sticker sticker={byId[piece.id]} tilt={piece.r} />
          </button>
        ))}
      </div>
      <p role="status" className="text-sm text-gray-700 dark:text-gray-300 mt-2 min-h-[1.25rem]">{msg}</p>
    </div>
  );
}

export default function PlaygroundPage() {
  const [found, setFound] = useState(getFound);

  useEffect(() => {
    document.title = "Playground — Lorelai Raras";
    return onFound(() => setFound(getFound()));
  }, []);

  return (
    <SubpageShell current="playground" windowTitle="playground.exe">
      <h1 className="font-gothic text-4xl sm:text-5xl text-gradient leading-tight">Playground</h1>
      <p className="text-gray-700 dark:text-gray-300 mt-2 mb-8 max-w-2xl">
        Little stickers are stuck around the site. Click one to peel it off into your sticker book, then decorate the
        corkboard. Totally optional — nothing important lives here. <span aria-hidden="true">(｡•̀ᴗ-)✧</span>
      </p>

      <section aria-labelledby="book-title" className="mb-10">
        <h2 id="book-title" className="win-title">Sticker Book</h2>
        <p className="font-pixel text-xs text-pink-700 dark:text-pink-300 mb-4">
          {found.length} / {stickers.length} collected{found.length === stickers.length ? " — you found them all! (˶˃ ᵕ ˂˶)" : ""}
        </p>
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {stickers.map((s) => {
            const has = found.includes(s.id);
            return (
              <li key={s.id} className={`p-4 text-center ${has ? "glass hover-card rounded-[1rem]" : "sticker-slot"}`}>
                <p className="min-h-[3.5rem] flex items-center justify-center mb-2" aria-hidden="true">
                  {has ? <Sticker sticker={s} className="sticker-big" /> : <span className="text-2xl text-pink-600 dark:text-pink-300">?</span>}
                </p>
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{has ? s.name : "Not found yet"}</p>
                {!has && <p className="text-xs text-gray-700 dark:text-gray-400 mt-1">Hint: {s.where}</p>}
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="board-title">
        <h2 id="board-title" className="win-title">Corkboard</h2>
        <StickerBoard found={found} />
      </section>
    </SubpageShell>
  );
}
