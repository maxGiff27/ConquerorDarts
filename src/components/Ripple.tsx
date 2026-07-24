export function Ripple({ size = 260 }: { size?: number }) {
  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
      aria-hidden
    >
      {[0, 0.6, 1.2].map((delay) => (
        <span
          key={delay}
          className="animate-ripple absolute rounded-full border-2 border-fuchsia-400/60"
          style={{ width: size * 0.35, height: size * 0.35, animationDelay: `${delay}s` }}
        />
      ))}
      <div className="relative z-10 w-[35%] h-[35%] rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-500 shadow-[0_0_40px_rgba(192,132,252,0.7)]" />
    </div>
  );
}

export function WaveBars({ className = '' }: { className?: string }) {
  const heights = [10, 18, 26, 16, 22, 12, 20];
  return (
    <div className={`flex items-end gap-1 h-6 ${className}`} aria-hidden>
      {heights.map((h, i) => (
        <span
          key={i}
          className="wave-bar w-1 rounded-full bg-fuchsia-400"
          style={{ height: h, animationDelay: `${i * 0.09}s` }}
        />
      ))}
    </div>
  );
}
