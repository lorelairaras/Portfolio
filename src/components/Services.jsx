import { services, dividers } from "../data/content";
import SectionDivider from "./SectionDivider";
import useReveal from "../hooks/useReveal";

export default function Services() {
  const ref = useReveal();
  return (
    <section id="services" ref={ref} className="mt-16">
      <h2 className="win-title">What I Can Help With</h2>
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
        {services.map((service) => (
          <div key={service.title} className="hover-card glass border border-pink-500/15 rounded-[2rem] p-6 shadow-softpink">
            <h3 className="text-pink-600 dark:text-pink-300 text-xl mb-3">{service.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">{service.text}</p>
          </div>
        ))}
      </div>
      <SectionDivider symbol={dividers.services} />
    </section>
  );
}
