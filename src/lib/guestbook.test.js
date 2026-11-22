import { beforeEach, describe, expect, it } from "vitest";
import {
  LIMITS,
  addEntry,
  canAdd,
  cleanText,
  isSafeImage,
  loadEntries,
  makeDrawingEntry,
  makeMessageEntry,
  removeEntry,
  sanitizeStored,
  saveEntries,
  STORAGE_KEY,
} from "./guestbook";

// minimal in-memory localStorage for the node test environment
function installStorage({ failWith } = {}) {
  const data = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (k) => (data.has(k) ? data.get(k) : null),
      setItem: (k, v) => {
        if (failWith) {
          const err = new Error("nope");
          err.name = failWith;
          throw err;
        }
        data.set(k, String(v));
      },
      removeItem: (k) => data.delete(k),
    },
  };
  return data;
}

const PNG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

describe("cleanText", () => {
  it("strips control and bidi-override characters", () => {
    expect(cleanText("hi\u0000 the‮re")).toBe("hi there");
  });
  it("collapses whitespace for single-line fields", () => {
    expect(cleanText("  a \n\t b  ")).toBe("a b");
  });
  it("keeps up to one blank line in multiline text", () => {
    expect(cleanText("a\r\n\n\n\nb", { multiline: true })).toBe("a\n\nb");
  });
});

describe("makeMessageEntry", () => {
  it("accepts a valid message", () => {
    const { entry, errors } = makeMessageEntry({ name: " Mei ", text: "hello!", kaomoji: "♡" });
    expect(errors).toEqual({});
    expect(entry).toMatchObject({ kind: "message", name: "Mei", text: "hello!", kaomoji: "♡" });
    expect(entry.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
  it("requires a name and text", () => {
    const { entry, errors } = makeMessageEntry({ name: "   ", text: "" });
    expect(entry).toBeNull();
    expect(errors.name).toBeTruthy();
    expect(errors.text).toBeTruthy();
  });
  it("rejects over-long input", () => {
    const { errors } = makeMessageEntry({ name: "x".repeat(LIMITS.name + 1), text: "y".repeat(LIMITS.message + 1) });
    expect(errors.name).toMatch(/under/);
    expect(errors.text).toMatch(/under/);
  });
  it("drops kaomoji that are not on the list", () => {
    const { entry } = makeMessageEntry({ name: "a", text: "b", kaomoji: "<img src=x>" });
    expect(entry.kaomoji).toBeNull();
  });
  it("stores markup as plain text (React escapes it on render)", () => {
    const { entry } = makeMessageEntry({ name: "a", text: "<script>alert(1)</script>" });
    expect(entry.text).toBe("<script>alert(1)</script>");
  });
});

describe("drawings", () => {
  it("accepts only base64 PNG data URLs", () => {
    expect(isSafeImage(PNG)).toBe(true);
    expect(isSafeImage("data:image/svg+xml;base64,PHN2Zz4=")).toBe(false);
    expect(isSafeImage("javascript:alert(1)")).toBe(false);
    expect(isSafeImage("data:image/png;base64,abc\"onerror=1")).toBe(false);
    expect(isSafeImage("data:image/png;base64," + "A".repeat(LIMITS.imageBytes))).toBe(false);
  });
  it("builds a drawing entry with a trimmed caption", () => {
    const { entry } = makeDrawingEntry({ name: "Mei", image: PNG, caption: "  a cat  " });
    expect(entry).toMatchObject({ kind: "drawing", caption: "a cat" });
  });
  it("rejects unsafe images", () => {
    const { entry, errors } = makeDrawingEntry({ name: "Mei", image: "data:text/html,hi" });
    expect(entry).toBeNull();
    expect(errors.image).toBeTruthy();
  });
});

describe("sanitizeStored", () => {
  it("drops malformed or tampered entries", () => {
    const list = sanitizeStored([
      { id: "1", kind: "message", name: "ok", text: "fine", date: "2026-11-22" },
      { id: "2", kind: "message", name: "", text: "no name" },
      { id: "3", kind: "drawing", name: "x", image: "javascript:alert(1)" },
      { id: "4", kind: "weird", name: "x" },
      null,
      "string",
    ]);
    expect(list.map((e) => e.id)).toEqual(["1"]);
  });
  it("returns [] for non-arrays", () => {
    expect(sanitizeStored({})).toEqual([]);
  });
});

describe("list helpers + storage", () => {
  beforeEach(() => installStorage());

  it("adds newest first, caps the list, and removes by id", () => {
    let list = [];
    for (let i = 0; i < LIMITS.entries + 3; i++) list = addEntry(list, { id: String(i) });
    expect(list).toHaveLength(LIMITS.entries);
    expect(list[0].id).toBe(String(LIMITS.entries + 2));
    expect(removeEntry(list, list[0].id)).toHaveLength(LIMITS.entries - 1);
  });

  it("round-trips entries through storage", () => {
    const { entry } = makeMessageEntry({ name: "Mei", text: "hi" });
    expect(saveEntries([entry])).toEqual({ ok: true });
    expect(loadEntries()).toEqual([entry]);
  });

  it("survives corrupted JSON", () => {
    window.localStorage.setItem(STORAGE_KEY, "{not json");
    expect(loadEntries()).toEqual([]);
  });

  it("reports quota errors instead of throwing", () => {
    installStorage({ failWith: "QuotaExceededError" });
    expect(saveEntries([])).toEqual({ ok: false, error: "quota" });
  });

  it("refuses to save more than the size budget", () => {
    const big = Array.from({ length: 10 }, (_, i) => ({ id: String(i), kind: "drawing", image: "x".repeat(LIMITS.imageBytes) }));
    expect(saveEntries(big)).toEqual({ ok: false, error: "quota" });
  });

  it("caps the number of drawings a visitor keeps", () => {
    const drawings = Array.from({ length: LIMITS.drawings }, (_, i) => ({ id: String(i), kind: "drawing" }));
    expect(canAdd(drawings, { kind: "drawing" }).ok).toBe(false);
    expect(canAdd(drawings, { kind: "message" }).ok).toBe(true);
    expect(canAdd([], { kind: "drawing" }).ok).toBe(true);
  });

  it("reports blocked storage instead of throwing", () => {
    installStorage({ failWith: "SecurityError" });
    expect(saveEntries([])).toEqual({ ok: false, error: "unavailable" });
  });
});
