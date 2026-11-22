// Tiny synthesized interface sounds (no audio files). OFF by default;
// the visitor turns them on with the speaker toggle. Preference is kept
// in localStorage and shared across pages via a window event.

import { readJSON, writeJSON } from "./storage";

const KEY = "lr-sound";
const EVENT = "lr-sound-change";
let ctx = null;

export const isSoundOn = () => readJSON(KEY, false) === true;

export function setSoundOn(on) {
  writeJSON(KEY, !!on);
  window.dispatchEvent(new CustomEvent(EVENT, { detail: !!on }));
  if (on) play("select");
}

export function onSoundChange(cb) {
  const handler = (e) => cb(e.detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

const TONES = {
  hover: [{ f: 880, d: 0.05, v: 0.025 }],
  select: [
    { f: 660, d: 0.06, v: 0.05 },
    { f: 990, d: 0.09, v: 0.04, t: 0.06 },
  ],
  back: [
    { f: 700, d: 0.06, v: 0.04 },
    { f: 470, d: 0.08, v: 0.035, t: 0.06 },
  ],
  collect: [
    { f: 784, d: 0.07, v: 0.05 },
    { f: 988, d: 0.07, v: 0.05, t: 0.07 },
    { f: 1319, d: 0.12, v: 0.045, t: 0.14 },
  ],
};

export function play(name) {
  if (!isSoundOn()) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = ctx || new AC();
    if (ctx.state === "suspended") ctx.resume();
    const now = ctx.currentTime;
    (TONES[name] || TONES.select).forEach(({ f, d, v, t = 0 }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = f;
      gain.gain.setValueAtTime(0, now + t);
      gain.gain.linearRampToValueAtTime(v, now + t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + t + d);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + t);
      osc.stop(now + t + d + 0.02);
    });
  } catch {
    /* audio is decorative — ignore failures */
  }
}
