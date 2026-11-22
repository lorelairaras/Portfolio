import { links } from "../data/content";

const items = [
  { href: `mailto:${links.email}`, label: "Email", symbol: "✉" },
  { href: links.github, label: "GitHub (opens in a new tab)", text: "GH", external: true },
  { href: links.linkedin, label: "LinkedIn (opens in a new tab)", text: "in", external: true },
  { href: links.resume, label: "Resume", symbol: "✦" },
];

export default function FloatingDock() {
  return (
    <nav className="floating-dock" aria-label="Quick links">
      <div className="glass border border-pink-500/20 rounded-full px-2 py-3 shadow-softpink flex flex-col gap-2 items-center">
        {items.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer" : undefined}
            aria-label={item.label}
            className="text-pink-600 dark:text-pink-300 hover:text-pink-800 dark:hover:text-white hover:bg-pink-500/10 transition text-base font-semibold w-10 h-10 rounded-full flex items-center justify-center"
          >
            <span aria-hidden="true">{item.symbol || item.text}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
