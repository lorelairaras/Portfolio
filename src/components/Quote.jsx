import { quote } from "../data/content";
import useReveal from "../hooks/useReveal";

export default function Quote() {
  const ref = useReveal();
  return (
    <section id="quote" ref={ref} className="mt-16">
      <figure className="quote-glow hover-card glass border border-pink-500/15 rounded-[2rem] p-8 shadow-softpink text-center">
        <blockquote className="text-pink-700 dark:text-pink-200 text-xl md:text-2xl leading-relaxed italic">
          “{quote.text}”
        </blockquote>
        <figcaption className="text-gray-600 dark:text-gray-400 mt-3">— {quote.author}</figcaption>
      </figure>
    </section>
  );
}
