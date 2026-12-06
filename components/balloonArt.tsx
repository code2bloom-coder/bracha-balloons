/**
 * איור בלון לטקס: צורת טיפה עם קשר, הצללה שנגזרת מהצבע,
 * ברק רחב + נקודת ברק, ואור מוחזר בקצה התחתון.
 * מערכת הקואורדינטות: 100 רוחב, גוף 4–113, קשר עד ~126.
 */

const SHADOW = "#3B1F5E";

const rgb = (h: string) => {
  const n = parseInt(h.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255] as const;
};
const toHex = (r: number, g: number, b: number) =>
  "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

export const mix = (a: string, b: string, t: number) => {
  const A = rgb(a);
  const B = rgb(b);
  return toHex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
};

export const BODY =
  "M50 4C78 4 96 26 96 54C96 82 74 103 56 111L50 113L44 111C26 103 4 82 4 54C4 26 22 4 50 4Z";

/** גרדיאנטים לכל צבע. p = קידומת ייחודית למזהים */
export function BalloonDefs({ colors, p }: { colors: string[]; p: string }) {
  return (
    <defs>
      {colors.map((c, i) => (
        <g key={c}>
          <radialGradient id={`${p}b${i}`} cx="0.36" cy="0.3" r="0.85">
            <stop offset="0" stopColor={mix(c, "#ffffff", 0.5)} />
            <stop offset="0.3" stopColor={mix(c, "#ffffff", 0.18)} />
            <stop offset="0.62" stopColor={c} />
            <stop offset="0.88" stopColor={mix(c, SHADOW, 0.3)} />
            <stop offset="1" stopColor={mix(c, SHADOW, 0.5)} />
          </radialGradient>
          <radialGradient id={`${p}r${i}`} cx="0.76" cy="0.9" r="0.5">
            <stop offset="0" stopColor={mix(c, "#ffffff", 0.35)} stopOpacity="0.75" />
            <stop offset="1" stopColor={c} stopOpacity="0" />
          </radialGradient>
        </g>
      ))}
      <linearGradient id={`${p}s`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
        <stop offset="1" stopColor="#fff" stopOpacity="0.08" />
      </linearGradient>
    </defs>
  );
}

/** גוף הבלון עם קשר וברק. i = אינדקס הצבע ב-BalloonDefs */
export function BalloonShape({ p, i, c }: { p: string; i: number; c: string }) {
  return (
    <g strokeLinejoin="round">
      <path d="M44 109Q50 114 56 109Q61 120 50 127Q39 120 44 109Z" fill={mix(c, SHADOW, 0.32)} />
      <path d={BODY} fill={`url(#${p}b${i})`} />
      <path d={BODY} fill={`url(#${p}r${i})`} />
      <path d="M20 34C21 19 33 9 47 8C38 14 31 23 29 38C28 43 19 41 20 34Z" fill={`url(#${p}s)`} opacity="0.85" />
      <ellipse cx="30" cy="22" rx="3.2" ry="5.5" fill="#fff" opacity="0.92" transform="rotate(-32 30 22)" />
      <path d="M85 68C82 85 71 98 57 106" fill="none" stroke="#fff" strokeOpacity="0.34" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}
