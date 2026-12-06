/** דודלים בקו מצויר ביד: כוכב, לב, סלסול ועיגולים. אלמנטי קישוט בלבד */
type Kind = "star" | "heart" | "swirl" | "dots" | "cloud";

const INK = "#2B2340";

export default function Doodle({ kind, color = "#FFC93C", className = "" }: { kind: Kind; color?: string; className?: string }) {
  const common = { fill: "none", stroke: INK, strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg viewBox={kind === "cloud" ? "0 0 56 48" : "0 0 48 48"} className={className} aria-hidden="true" focusable="false">
      {kind === "star" && (
        <>
          <path d="M24 5l5.2 12.4L43 19l-10.2 9 3.2 13.6L24 34.4 12 41.6 15.2 28 5 19l13.8-1.6z" fill={color} fillOpacity="0.45" stroke="none" />
          <path d="M24 5l5.2 12.4L43 19l-10.2 9 3.2 13.6L24 34.4 12 41.6 15.2 28 5 19l13.8-1.6z" {...common} />
        </>
      )}
      {kind === "heart" && (
        <>
          <path d="M24 40C8 28 5 18 11 12c5-4 10-1 13 4 3-5 8-8 13-4 6 6 3 16-13 28z" fill={color} fillOpacity="0.45" stroke="none" />
          <path d="M24 40C8 28 5 18 11 12c5-4 10-1 13 4 3-5 8-8 13-4 6 6 3 16-13 28z" {...common} />
        </>
      )}
      {kind === "swirl" && <path d="M6 30c6-14 14-14 15-4s-8 10-8 3 9-14 18-8 4 16 12 6" {...common} stroke={color} strokeWidth="3" />}
      {kind === "dots" && (
        <>
          <circle cx="12" cy="14" r="5" {...common} fill={color} fillOpacity="0.45" />
          <circle cx="34" cy="10" r="3.2" {...common} />
          <circle cx="30" cy="32" r="6" {...common} fill={color} fillOpacity="0.3" />
          <circle cx="10" cy="36" r="2.6" {...common} />
        </>
      )}
      {kind === "cloud" && (
        <>
          <path d="M12 36a8 8 0 0 1-1-15.9A11 11 0 0 1 31 15a9 9 0 0 1 17 5 7.5 7.5 0 0 1 3 14.5" transform="scale(.9) translate(0 2)" {...common} />
        </>
      )}
    </svg>
  );
}
