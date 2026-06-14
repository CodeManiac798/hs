/* Himalaya Sagar wordmark + peak monogram.
   `tone` switches between dark (on cream) and light (on photo/dark) treatments. */
export default function Logo({ tone = "dark", compact = false }) {
  const isLight = tone === "light";
  const ink = isLight ? "#FBF6EC" : "#4A3320";
  const sub = isLight ? "rgba(251,246,236,0.72)" : "#A4502F";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className="grid place-items-center rounded-full shadow-soft"
        style={{
          width: 44,
          height: 44,
          background: isLight
            ? "rgba(251,246,236,0.12)"
            : "linear-gradient(150deg,#BC6443,#7A2E2C)",
          border: isLight ? "1px solid rgba(251,246,236,0.35)" : "none",
        }}
        aria-hidden="true"
      >
        <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
          {/* twin Himalayan peaks */}
          <path
            d="M3 24 L11 9 L15.5 17 L20 7 L29 24 Z"
            fill={isLight ? "#FBF6EC" : "#FBF6EC"}
            opacity="0.95"
          />
          <path d="M11 9 L13.7 14 L9.4 15.5 Z" fill="#D2A94F" />
          <path d="M20 7 L23 13 L17.6 14 Z" fill="#D2A94F" />
          {/* river / sagar line */}
          <path
            d="M4 27 C 10 25, 13 29, 16 27 S 23 25, 28 27"
            stroke="#D2A94F"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </span>
      {!compact && (
        <span className="leading-none">
          <span
            className="block font-serif text-[1.18rem] font-semibold tracking-tight"
            style={{ color: ink }}
          >
            Himalaya Sagar
          </span>
          <span
            className="mt-0.5 block text-[0.6rem] font-semibold uppercase tracking-[0.32em]"
            style={{ color: sub }}
          >
            Pure Veg · Since Generations
          </span>
        </span>
      )}
    </span>
  );
}
