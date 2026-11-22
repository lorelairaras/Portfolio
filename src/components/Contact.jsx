import { links } from "../data/content";
import useReveal from "../hooks/useReveal";
import ContactForm from "./ContactForm";

const cards = [
  { href: `mailto:${links.email}`, label: "Email", symbol: "✉" },
  { href: links.github, label: "GitHub", symbol: "✧", external: true },
  { href: links.linkedin, label: "LinkedIn", symbol: "☾", external: true },
  { href: links.resume, label: "Resume", symbol: "✦" },
];

export default function Contact() {
  const ref = useReveal();
  return (
    <section id="contact" ref={ref} aria-labelledby="contact-title" className="mt-16 mb-16">
      <h2 id="contact-title" className="win-title">Contact</h2>
      <p className="text-gray-700 dark:text-gray-300 mb-6 max-w-2xl">
        Whether it’s about work, a project, or just saying hi — my inbox is open.{" "}
        <span aria-hidden="true">(˶˃ ᵕ ˂˶)</span>
      </p>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6 items-start">
        <ContactForm />
        <div className="grid grid-cols-2 gap-4">
          {cards.map((card) => (
            <a
              key={card.label}
              href={card.href}
              target={card.external ? "_blank" : undefined}
              rel={card.external ? "noreferrer" : undefined}
              className="hover-card glass rounded-[1.25rem] p-5 min-h-[64px] flex items-center justify-center gap-3 text-gray-800 dark:text-gray-200 shadow-softpink"
            >
              <span className="text-pink-600 dark:text-pink-400" aria-hidden="true">{card.symbol}</span>
              {card.label}
              {card.external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          ))}
          <a
            href={links.guestbook}
            className="col-span-2 hover-card glass rounded-[1.25rem] p-5 min-h-[64px] flex items-center justify-center gap-3 text-gray-800 dark:text-gray-200 shadow-softpink"
          >
            <span className="text-pink-600 dark:text-pink-400" aria-hidden="true">✎</span>
            Sign my guestbook
          </a>
        </div>
      </div>
    </section>
  );
}
