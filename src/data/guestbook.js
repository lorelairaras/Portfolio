// ─────────────────────────────────────────────────────────────
// Featured guestbook wall — entries YOU choose to show to everyone.
//
// The guestbook has no server: visitors’ entries stay in their own
// browser. If someone sends you a message or drawing you’d like to
// feature (by email, for example), add it here.
//
//   { id: "unique-id", name: "Display name", date: "YYYY-MM-DD",
//     kind: "message", text: "…", kaomoji: "(˶ᵔ ᵕ ᵔ˶)" }
//
//   { id: "unique-id", name: "Display name", date: "YYYY-MM-DD",
//     kind: "drawing", image: "./guestbook/<file>.png", alt: "what it shows" }
//
// Drawings: put the PNG in public/guestbook/ and reference it as above.
// ─────────────────────────────────────────────────────────────

export const featuredEntries = [
  {
    id: "welcome",
    name: "Lorelai",
    date: "2026-11-22",
    kind: "message",
    text: "Welcome to my guestbook! Leave a note or a doodle — thank you for stopping by.",
    kaomoji: "(˶ᵔ ᵕ ᵔ˶)",
  },
];
