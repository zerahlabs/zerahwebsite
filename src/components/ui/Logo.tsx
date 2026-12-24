type LogoProps = {
  className?: string;
  /** Hide the wordmark and show only the mark. */
  markOnly?: boolean;
  /** Invert for dark surfaces: the square gets a light hairline. */
  onDark?: boolean;
};

/**
 * Zerah Labs identity mark — a charcoal square carrying a lime "Z" drawn
 * from three strokes: top bar, diagonal, bottom bar.
 */
export default function Logo({ className = "", markOnly = false, onDark = false }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          fill="#16181a"
          stroke={onDark ? "rgba(233,232,227,0.22)" : "rgba(22,24,26,1)"}
          strokeWidth="1"
        />
        <path
          d="M9 9h14M23 9 10 23m0 0h14"
          fill="none"
          stroke="#c6f24e"
          strokeWidth="2.6"
          strokeLinecap="square"
        />
      </svg>
      {!markOnly && (
        <span className="text-[1.02rem] font-medium tracking-tight leading-none">
          Zerah <span className={onDark ? "text-night-mute" : "text-ink-mute"}>Labs</span>
        </span>
      )}
    </span>
  );
}
