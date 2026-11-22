// Guestbook logic, kept free of React so it can be unit-tested.
// Entries live only in the visitor's own browser (localStorage) —
// nothing is sent anywhere, so no personal data is collected.

import { readJSON, writeJSON } from "./storage";

export const STORAGE_KEY = "lr-guestbook-v1";
export const LIMITS = {
  name: 32,
  message: 280,
  entries: 24, // oldest entries drop off beyond this
  drawings: 8, // drawings are big; cap them so storage never fills up
  imageBytes: 350_000, // ~350 KB per drawing as base64
  storedChars: 2_400_000, // stay under a 5 MB quota even at 2 bytes per character
};

export const KAOMOJI = ["꒰ᐢ. .ᐢ꒱", "(˶ᵔ ᵕ ᵔ˶)", "(｡•̀ᴗ-)✧", "(˶˃ ᵕ ˂˶)", "♡", "✦", "☾"];

const PNG_PREFIX = "data:image/png;base64,";
// strip control characters (keep normal newlines in messages)
const CONTROL = /[\u0000-\u0009\u000B-\u001F\u007F-\u009F​-‏‪-‮⁦-⁩]/g;

export function cleanText(value, { multiline = false } = {}) {
  let text = String(value ?? "").replace(CONTROL, "");
  text = multiline ? text.replace(/\r\n?/g, "\n").replace(/\n{3,}/g, "\n\n") : text.replace(/\s+/g, " ");
  return text.trim();
}

export function validateName(raw) {
  const name = cleanText(raw);
  if (!name) return { value: "", error: "Please add a display name (a nickname is fine)." };
  if (name.length > LIMITS.name) return { value: name, error: `Keep your name under ${LIMITS.name} characters.` };
  return { value: name, error: null };
}

export function validateMessage(raw) {
  const text = cleanText(raw, { multiline: true });
  if (!text) return { value: "", error: "Write a little something first." };
  if (text.length > LIMITS.message)
    return { value: text, error: `That’s a bit long — keep it under ${LIMITS.message} characters.` };
  return { value: text, error: null };
}

export function validateKaomoji(raw) {
  return KAOMOJI.includes(raw) ? raw : null;
}

export function isSafeImage(dataUrl) {
  return (
    typeof dataUrl === "string" &&
    dataUrl.startsWith(PNG_PREFIX) &&
    /^[A-Za-z0-9+/=]+$/.test(dataUrl.slice(PNG_PREFIX.length)) &&
    dataUrl.length <= LIMITS.imageBytes
  );
}

const newId = () =>
  (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`).slice(0, 36);

export function makeMessageEntry({ name, text, kaomoji }) {
  const n = validateName(name);
  const m = validateMessage(text);
  const errors = {};
  if (n.error) errors.name = n.error;
  if (m.error) errors.text = m.error;
  if (Object.keys(errors).length) return { entry: null, errors };
  return {
    entry: {
      id: newId(),
      kind: "message",
      name: n.value,
      text: m.value,
      kaomoji: validateKaomoji(kaomoji),
      date: new Date().toISOString().slice(0, 10),
    },
    errors: {},
  };
}

export function makeDrawingEntry({ name, image, caption }) {
  const n = validateName(name);
  const errors = {};
  if (n.error) errors.name = n.error;
  if (!isSafeImage(image)) errors.image = "That drawing couldn’t be saved — try a smaller one or clear and redraw.";
  const cap = cleanText(caption).slice(0, 80);
  if (Object.keys(errors).length) return { entry: null, errors };
  return {
    entry: {
      id: newId(),
      kind: "drawing",
      name: n.value,
      image,
      caption: cap || null,
      date: new Date().toISOString().slice(0, 10),
    },
    errors: {},
  };
}

// Re-validate everything read back from storage — it may have been edited by hand.
export function sanitizeStored(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter((e) => e && typeof e === "object" && typeof e.id === "string")
    .map((e) => {
      const name = validateName(e.name);
      if (name.error) return null;
      const date = /^\d{4}-\d{2}-\d{2}$/.test(e.date) ? e.date : "";
      if (e.kind === "message") {
        const m = validateMessage(e.text);
        if (m.error) return null;
        return { id: e.id, kind: "message", name: name.value, text: m.value, kaomoji: validateKaomoji(e.kaomoji), date };
      }
      if (e.kind === "drawing" && isSafeImage(e.image)) {
        return {
          id: e.id,
          kind: "drawing",
          name: name.value,
          image: e.image,
          caption: e.caption ? cleanText(e.caption).slice(0, 80) : null,
          date,
        };
      }
      return null;
    })
    .filter(Boolean)
    .slice(0, LIMITS.entries);
}

export function loadEntries() {
  return sanitizeStored(readJSON(STORAGE_KEY, []));
}

export function saveEntries(list) {
  const trimmed = list.slice(0, LIMITS.entries);
  if (JSON.stringify(trimmed).length > LIMITS.storedChars) return { ok: false, error: "quota" };
  return writeJSON(STORAGE_KEY, trimmed);
}

// Checks a new entry against the per-browser limits before it is added.
export function canAdd(list, entry) {
  if (entry.kind === "drawing" && list.filter((e) => e.kind === "drawing").length >= LIMITS.drawings) {
    return { ok: false, error: `You can keep up to ${LIMITS.drawings} drawings here — download and delete an older one first.` };
  }
  return { ok: true };
}

export function addEntry(list, entry) {
  return [entry, ...list].slice(0, LIMITS.entries);
}

export function removeEntry(list, id) {
  return list.filter((e) => e.id !== id);
}
