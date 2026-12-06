/**
 * איור בלונים בכמה סגנונות. מערכת הקואורדינטות: 100 רוחב, גוף 4–113, קשר עד ~127.
 *  gloss      בלון לטקס מבריק (הסגנון הנוכחי)
 *  matte      לטקס מט רך בגוונים שקטים (כמו גרלנדות אורגניות)
 *  chrome     בלון כרום/רדיד מתכתי (זהב, רוז-גולד, כסף)
 *  flat       צורות שטוחות ונקיות בצבע מלא
 *  watercolor צבעי מים, קצוות רכים ולא מושלמים
 *  line       קווי מתאר בכתב יד עם כתמי צבע
 */
export type BalloonVariant = "gloss" | "matte" | "chrome" | "flat" | "watercolor" | "line";

const SHADOW = "#3B1F5E";
const INK = "#2B2340";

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
export const KNOT = "M44 109Q50 114 56 109Q61 120 50 127Q39 120 44 109Z";

/** גרדיאנטים ופילטרים לכל צבע. p = קידומת ייחודית למזהים */
export function BalloonDefs({ colors, p, variant = "gloss" }: { colors: string[]; p: string; variant?: BalloonVariant }) {
  return (
    <defs>
      {colors.map((c, i) => {
        if (variant === "matte")
          return (
            <radialGradient key={c} id={`${p}b${i}`} cx="0.4" cy="0.32" r="0.8">
              <stop offset="0" stopColor={mix(c, "#ffffff", 0.2)} />
              <stop offset="0.55" stopColor={c} />
              <stop offset="1" stopColor={mix(c, SHADOW, 0.22)} />
            </radialGradient>
          );
        if (variant === "chrome")
          return (
            <linearGradient key={c} id={`${p}b${i}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={mix(c, "#ffffff", 0.78)} />
              <stop offset="0.2" stopColor={mix(c, "#ffffff", 0.3)} />
              <stop offset="0.38" stopColor={c} />
              <stop offset="0.52" stopColor={mix(c, SHADOW, 0.6)} />
              <stop offset="0.66" stopColor={mix(c, "#ffffff", 0.4)} />
              <stop offset="0.86" stopColor={c} />
              <stop offset="1" stopColor={mix(c, SHADOW, 0.5)} />
            </linearGradient>
          );
        if (variant === "watercolor")
          return (
            <radialGradient key={c} id={`${p}b${i}`} cx="0.42" cy="0.35" r="0.75">
              <stop offset="0" stopColor={mix(c, "#ffffff", 0.45)} />
              <stop offset="0.6" stopColor={c} />
              <stop offset="1" stopColor={mix(c, SHADOW, 0.18)} />
            </radialGradient>
          );
        if (variant === "gloss")
          return (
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
          );
        return null;
      })}
      {variant === "gloss" && (
        <linearGradient id={`${p}s`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.08" />
        </linearGradient>
      )}
      {variant === "matte" && (
        <filter id={`${p}bl`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      )}
      {variant === "watercolor" && (
        <filter id={`${p}f`} x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" result="d" />
          <feGaussianBlur in="d" stdDeviation="0.7" />
        </filter>
      )}
      {variant === "line" && (
        <filter id={`${p}f`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" />
        </filter>
      )}
    </defs>
  );
}

/** גוף הבלון עם קשר. i = אינדקס הצבע ב-BalloonDefs */
export function BalloonShape({ p, i, c, variant = "gloss", filtered = true }: { p: string; i: number; c: string; variant?: BalloonVariant; filtered?: boolean }) {
  if (variant === "matte")
    return (
      <g>
        <path d={KNOT} fill={mix(c, SHADOW, 0.22)} />
        <path d={BODY} fill={`url(#${p}b${i})`} />
        <ellipse cx="33" cy="28" rx="13" ry="21" fill="#fff" opacity="0.28" transform="rotate(-26 33 28)" filter={`url(#${p}bl)`} />
      </g>
    );

  if (variant === "chrome")
    return (
      <g>
        <path d={KNOT} fill={mix(c, SHADOW, 0.4)} />
        <path d={BODY} fill={`url(#${p}b${i})`} />
        <path d="M7 64C30 53 70 53 93 64" fill="none" stroke={SHADOW} strokeOpacity="0.22" strokeWidth="1.6" />
        <path d="M20 34C21 19 33 9 47 8C38 14 31 23 29 38C28 43 19 41 20 34Z" fill="#fff" opacity="0.92" />
        <ellipse cx="72" cy="86" rx="2.6" ry="6" fill="#fff" opacity="0.8" transform="rotate(38 72 86)" />
      </g>
    );

  if (variant === "flat")
    return (
      <g>
        <path d={KNOT} fill={mix(c, SHADOW, 0.25)} />
        <path d={BODY} fill={c} />
        <path d="M50 4C78 4 96 26 96 54C96 82 74 103 56 111L50 113L58 106C80 92 87 72 87 54C87 30 72 11 50 4Z" fill={mix(c, SHADOW, 0.16)} />
        <ellipse cx="29" cy="30" rx="4.2" ry="11" fill="#fff" opacity="0.55" transform="rotate(-24 29 30)" />
      </g>
    );

  if (variant === "watercolor")
    return (
      <g filter={filtered ? `url(#${p}f)` : undefined}>
        <path d={KNOT} fill={mix(c, SHADOW, 0.2)} opacity="0.85" />
        <path d={BODY} fill={`url(#${p}b${i})`} opacity="0.92" />
        <path d={BODY} fill="none" stroke={mix(c, SHADOW, 0.3)} strokeWidth="3.5" opacity="0.28" />
        <ellipse cx="32" cy="28" rx="11" ry="17" fill="#fff" opacity="0.5" transform="rotate(-28 32 28)" />
        <ellipse cx="66" cy="78" rx="12" ry="9" fill={mix(c, "#ffffff", 0.4)} opacity="0.3" />
      </g>
    );

  if (variant === "line")
    return (
      <g filter={filtered ? `url(#${p}f)` : undefined} strokeLinecap="round" strokeLinejoin="round">
        <path d={KNOT} fill={INK} />
        <path d={BODY} fill={c} fillOpacity="0.28" stroke={INK} strokeWidth="2.6" />
        <path d="M62 30C74 40 80 58 72 78M70 24C84 38 90 60 80 84" fill="none" stroke={c} strokeWidth="4" opacity="0.85" />
        <path d="M22 36C23 26 29 17 37 13" fill="none" stroke={INK} strokeWidth="2.4" />
      </g>
    );

  return (
    <g strokeLinejoin="round">
      <path d={KNOT} fill={mix(c, SHADOW, 0.32)} />
      <path d={BODY} fill={`url(#${p}b${i})`} />
      <path d={BODY} fill={`url(#${p}r${i})`} />
      <path d="M20 34C21 19 33 9 47 8C38 14 31 23 29 38C28 43 19 41 20 34Z" fill={`url(#${p}s)`} opacity="0.85" />
      <ellipse cx="30" cy="22" rx="3.2" ry="5.5" fill="#fff" opacity="0.92" transform="rotate(-32 30 22)" />
      <path d="M85 68C82 85 71 98 57 106" fill="none" stroke="#fff" strokeOpacity="0.34" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}
