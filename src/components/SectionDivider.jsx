import { SigilDivider } from "./Sigil";

export default function SectionDivider({ symbol = "✦ ☾ ✦", className = "" }) {
  return (
    <div className={`section-divider ${className}`} aria-hidden="true">
      <SigilDivider className="hidden sm:block w-40" />
      <span>{symbol}</span>
      <SigilDivider className="hidden sm:block w-40" style={{ transform: "scaleX(-1)" }} />
    </div>
  );
}
