import { links } from "../data/content";
import useReveal from "../hooks/useReveal";
import ContactForm from "./ContactForm";

const cards = [
  { href: `mailto:${links.email}`, label: "Email", symbol: "✉" },
  { href: links.github, label: "GitHub", symbol: "✧" },
  { href: links.linkedin, label: "LinkedIn", symbol: "☾" },
  { href: links.resume, label: "Resume", symbol: "✦" },
];

export default function Contact() {
  const ref = useReveal();
  return (
    <section id="contact" ref={ref} className="mt-16 mb-16">
      <h2 className="win-title">Contact</h2>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6 items-start">
        <ContactForm />
        <div className="grid grid-cols-2 gap-4">
          {cards.map((card) => (
            <a
              key={card.label}
              href={card.href}
              target={card.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              className="hover-card glass rounded-[1.25rem] p-5 flex items-center justify-center gap-3 text-gray-800 dark:text-gray-200 shadow-softpink"
            >
              <span className="text-pink-500 dark:text-pink-400" aria-hidden="true">{card.symbol}</span>
              {card.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
