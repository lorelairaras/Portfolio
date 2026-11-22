import { readJSON, writeJSON } from "./storage";
import { stickers } from "../data/stickers";
import { play } from "./sound";

const KEY = "lr-stickers";
const BOARD_KEY = "lr-sticker-board";
const EVENT = "lr-sticker-found";
const valid = new Set(stickers.map((s) => s.id));

export const getFound = () => {
  const list = readJSON(KEY, []);
  return Array.isArray(list) ? list.filter((id) => valid.has(id)) : [];
};

export function collect(id) {
  if (!valid.has(id)) return false;
  const found = getFound();
  if (found.includes(id)) return false;
  writeJSON(KEY, [...found, id]);
  play("collect");
  window.dispatchEvent(new CustomEvent(EVENT, { detail: id }));
  return true;
}

export function onFound(cb) {
  const handler = (e) => cb(e.detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

// sticker board placements: [{ uid, id, x, y, r }] with x/y as 0–1 fractions
export function getBoard() {
  const list = readJSON(BOARD_KEY, []);
  if (!Array.isArray(list)) return [];
  return list
    .filter((p) => p && valid.has(p.id) && Number.isFinite(p.x) && Number.isFinite(p.y))
    .map((p) => ({ uid: String(p.uid), id: p.id, x: clamp(p.x), y: clamp(p.y), r: Number(p.r) || 0 }))
    .slice(0, 40);
}

export const saveBoard = (list) => writeJSON(BOARD_KEY, list.slice(0, 40));

const clamp = (n) => Math.min(1, Math.max(0, n));
