import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";

// Logical canvas size; the backing store is scaled by devicePixelRatio for
// crisp lines, and exports are made at this size to keep PNGs small.
const W = 600;
const H = 400;
const BG = "#ffffff";
// each undo frame is a full bitmap (~2 MB at 1.5× density), so keep the
// history short enough to stay well under mobile Safari's canvas memory limit
const MAX_HISTORY = 12;
const MAX_DPR = 1.5;

/**
 * Pointer-events drawing board: mouse, touch, and stylus (with pressure).
 * Parent controls tool/colour/size; exposes undo/redo/clear/export via ref.
 */
const DrawingBoard = forwardRef(function DrawingBoard({ color, size, tool, onChange }, ref) {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const drawing = useRef(null); // { id, x, y }
  const history = useRef({ stack: [], index: -1 });
  const [, force] = useState(0);

  // every history frame records whether the board was blank at that point,
  // so "empty" stays correct after Clear and after old frames are dropped
  const report = useCallback(() => {
    const h = history.current;
    onChange?.({
      canUndo: h.index > 0,
      canRedo: h.index < h.stack.length - 1,
      empty: !!h.stack[h.index]?.blank,
    });
  }, [onChange]);

  const snapshot = useCallback(
    (blank = false) => {
      const canvas = canvasRef.current;
      const h = history.current;
      const img = ctxRef.current.getImageData(0, 0, canvas.width, canvas.height);
      h.stack = h.stack.slice(0, h.index + 1);
      h.stack.push({ img, blank });
      if (h.stack.length > MAX_HISTORY) h.stack.shift();
      h.index = h.stack.length - 1;
      force((n) => n + 1);
      report();
    },
    [report]
  );

  const restore = useCallback(
    (i) => {
      const h = history.current;
      if (i < 0 || i >= h.stack.length) return;
      h.index = i;
      ctxRef.current.putImageData(h.stack[i].img, 0, 0);
      report();
    },
    [report]
  );

  // setup: scale backing store for crisp lines, fill white background
  useEffect(() => {
    const canvas = canvasRef.current;
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.scale(dpr, dpr);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, W, H);
    ctxRef.current = ctx;
    history.current = { stack: [], index: -1 };
    snapshot(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toLocal = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: ((e.clientX - rect.left) / rect.width) * W, y: ((e.clientY - rect.top) / rect.height) * H };
  };

  const widthFor = (e) => {
    // pen pressure varies width; mouse/touch report 0.5 (or 0) — treat as normal
    const p = e.pointerType === "pen" && e.pressure > 0 ? e.pressure : 0.5;
    return Math.max(1, size * (0.4 + p * 1.2)) * (tool === "eraser" ? 2 : 1);
  };

  const strokeTo = (e) => {
    const ctx = ctxRef.current;
    const pt = toLocal(e);
    ctx.strokeStyle = tool === "eraser" ? BG : color;
    ctx.lineWidth = widthFor(e);
    ctx.beginPath();
    ctx.moveTo(drawing.current.x, drawing.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    drawing.current.x = pt.x;
    drawing.current.y = pt.y;
  };

  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();
    try {
      canvasRef.current.setPointerCapture?.(e.pointerId);
    } catch {
      /* capture is a nicety (keeps strokes going past the edge); drawing works without it */
    }
    const pt = toLocal(e);
    drawing.current = { id: e.pointerId, ...pt };
    // a dot for a single tap
    const ctx = ctxRef.current;
    ctx.fillStyle = tool === "eraser" ? BG : color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, widthFor(e) / 2, 0, Math.PI * 2);
    ctx.fill();
  };

  const onPointerMove = (e) => {
    if (!drawing.current || drawing.current.id !== e.pointerId) return;
    e.preventDefault();
    // coalesced events give smoother lines on fast moves; the list can be
    // empty (or unsupported), so always fall back to the event itself
    const coalesced = e.nativeEvent.getCoalescedEvents?.() ?? [];
    (coalesced.length ? coalesced : [e]).forEach(strokeTo);
  };

  const endStroke = (e) => {
    if (!drawing.current || drawing.current.id !== e.pointerId) return;
    drawing.current = null;
    snapshot();
  };

  useImperativeHandle(ref, () => ({
    undo: () => restore(history.current.index - 1),
    redo: () => restore(history.current.index + 1),
    clear: () => {
      const ctx = ctxRef.current;
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, W, H);
      snapshot(true);
    },
    isEmpty: () => !!history.current.stack[history.current.index]?.blank,
    // export at logical size so the PNG stays small regardless of screen density
    toPNG: () => {
      const out = document.createElement("canvas");
      out.width = W;
      out.height = H;
      out.getContext("2d").drawImage(canvasRef.current, 0, 0, W, H);
      return out.toDataURL("image/png");
    },
  }));

  return (
    <div className="gb-canvas-wrap">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Drawing board. Draw with a mouse, finger, or stylus."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endStroke}
        onPointerCancel={endStroke}
        onLostPointerCapture={endStroke}
        onContextMenu={(e) => e.preventDefault()}
      />
    </div>
  );
});

export default DrawingBoard;
