const SPARKLES = [
  { top: "8%", left: "10%", size: "w-2 h-2", delay: "0s" },
  { top: "18%", left: "82%", size: "w-1.5 h-1.5", delay: "1s" },
  { top: "30%", left: "22%", size: "w-1.5 h-1.5", delay: "2s" },
  { top: "42%", left: "72%", size: "w-2 h-2", delay: "1.5s" },
  { top: "58%", left: "15%", size: "w-1.5 h-1.5", delay: "2.5s" },
  { top: "70%", left: "88%", size: "w-2 h-2", delay: "0.5s" },
  { top: "82%", left: "35%", size: "w-1.5 h-1.5", delay: "3s" },
  { top: "88%", left: "68%", size: "w-2 h-2", delay: "1.8s" },
];

/** Fixed background: twinkling sparkles + soft pink blobs. */
export default function BackgroundFX() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {SPARKLES.map((s, i) => (
        <div
          key={i}
          className={`sparkle ${s.size}`}
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
        />
      ))}
      <div className="absolute -top-24 left-[-80px] w-80 h-80 rounded-full bg-pink-500/10 blur-3xl" />
      <div className="absolute top-1/3 right-[-120px] w-96 h-96 rounded-full bg-pink-300/10 blur-3xl" />
      <div className="absolute bottom-[-80px] left-1/3 w-80 h-80 rounded-full bg-pink-700/10 blur-3xl" />
    </div>
  );
}
