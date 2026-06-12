import { links } from "../data/content";

const items = [
  { href: `mailto:${links.email}`, label: "Email", symbol: "✉" },
  { href: links.github, label: "GitHub", symbol: "" , text: "GH" },
  { href: links.linkedin, label: "LinkedIn", symbol: "", text: "in" },
  { href: links.resume, label: "Resume", symbol: "✦" },
];

export default function FloatingDock() {
  return (
    <div className="floating-dock">
      <div className="glass border border-pink-500/20 rounded-full px-3 py-4 shadow-softpink flex flex-col gap-4 items-center">
        {items.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
            aria-label={item.label}
            className="text-pink-500 dark:text-pink-300 hover:text-pink-700 dark:hover:text-white transition text-base font-semibold w-7 h-7 flex items-center justify-center"
          >
            {item.symbol || item.text}
          </a>
        ))}
      </div>
    </div>
  );
}
