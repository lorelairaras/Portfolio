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
  lastUpdated: "2026-11-22",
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
