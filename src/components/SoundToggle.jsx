import useSound from "../hooks/useSound";

/** Speaker toggle for the optional interface sounds (off by default). */
export default function SoundToggle({ className = "" }) {
  const { on, toggle } = useSound();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Turn interface sounds off" : "Turn interface sounds on"}
      title={on ? "Sounds on" : "Sounds off"}
      className={`icon-btn ${className}`}
    >
      <span aria-hidden="true">{on ? "♪" : "♪̸"}</span>
    </button>
  );
}
