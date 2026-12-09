// Scrolls to a section (vertical on phones, a storybook page on desktop) and
// moves focus to its heading so keyboard and screen-reader users land there too.
export default function goToSection(id) {
  const el = document.getElementById(id);
  if (!el) return false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start", inline: "start" });
  const heading = el.querySelector("h2, h1");
  if (heading) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
  return true;
}
