// ─────────────────────────────────────────────────────────────
// Digital Garden content — edit freely, no component changes needed.
//
// • lastUpdated: ISO date (YYYY-MM-DD). Set to null to hide the line.
// • Each section has a title, a symbol, an optional note, and items.
// • An item with `value: null` is a placeholder: it shows as
//   "✎ fill me in" while you run `npm run dev`, and is hidden on the
//   live site — so you never publish an empty slot by accident.
// ─────────────────────────────────────────────────────────────

export const garden = {
  lastUpdated: "2026-12-09",
  intro:
    "A little scrapbook of what I’m up to — less polished than the rest of the site, and updated whenever something changes.",
  sections: [
    {
      id: "building",
      title: "Currently building",
      symbol: "✦",
      items: [
        { label: "Portfolio", value: "Adding a guestbook, this garden, and small interactive bits" },
        { label: "Side projects", value: "Personal projects and small experiments" },
        { label: "LifeOS Dashboard", value: "Slowly rebuilding it" },
      ],
    },
    {
      id: "learning",
      title: "Currently learning",
      symbol: "☾",
      items: [
        { label: "Work", value: "Technical business analysis" },
        { label: "Data", value: "Data reporting" },
        { label: "Frontend", value: "Interactions and small animations" },
        { label: "Other interests", value: null },
      ],
    },
    {
      id: "exploring",
      title: "Recently exploring",
      symbol: "✧",
      note: "Websites, design ideas, tools, and creative experiments.",
      items: [
        { label: "Website I liked", value: null },
        { label: "Design idea", value: null },
        { label: "Tool I’m trying", value: null },
      ],
    },
    {
      id: "media",
      title: "On rotation",
      symbol: "♡",
      items: [
        { label: "Reading", value: null },
        { label: "Listening to", value: null },
        { label: "Watching", value: null },
      ],
    },
    // ── coming soon ──
    // These show only their note on the live site until you fill an item in
    // (items with `value: null` stay hidden). Replace a null with your own
    // short summary, prompt, or caption when it's ready.
    {
      id: "notes",
      title: "Garden notes · coming soon",
      symbol: "❀",
      note: "Short explainers, in my own words, on what I’m studying — how web apps, APIs, data, and delivery fit together.",
      items: [
        { label: "What happens between clicking Save and seeing it in the database", value: null },
        { label: "Authentication vs permissions", value: null },
        { label: "What makes a requirement testable", value: null },
      ],
    },
    {
      id: "promptlab",
      title: "PromptLab sampler · coming soon",
      symbol: "⌘",
      note: "A few prompts I actually use, each with what it’s for, an example, and where it fell short. Nothing goes up until I’ve tested it.",
      items: [
        { label: "Turning meeting notes into requirements", value: null },
        { label: "Reviewing acceptance criteria", value: null },
        { label: "Explaining a technical concept through one workflow", value: null },
      ],
    },
    {
      id: "shelves",
      title: "Shelves · coming soon",
      symbol: "▦",
      note: "A photo shelf, kitchen notes, and a media shelf — small, personal, and updated when I feel like it.",
      items: [
        { label: "Photo shelf", value: null },
        { label: "Kitchen notes", value: null },
        { label: "Media shelf", value: null },
      ],
    },
  ],
  outside: {
    title: "Outside the screen",
    symbol: "☆",
    tags: [
      "music",
      "concerts",
      "photography",
      "cooking",
      "thrifting",
      "reading",
      "films",
      "documentaries",
      "travel",
      "hiking",
      "swimming",
      "cycling",
    ],
  },
};
