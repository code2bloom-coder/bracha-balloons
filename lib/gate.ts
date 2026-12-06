/** לוגיקת "בנו שער בלונים": צורות, פלטות, פריסה אורגנית ושיתוף */

export type GateShape = "arch" | "columns" | "garland" | "heart";

export const GATE_SHAPES: { key: GateShape; label: string }[] = [
  { key: "arch", label: "קשת" },
  { key: "columns", label: "עמודים" },
  { key: "garland", label: "גרלנד" },
  { key: "heart", label: "לב" },
];

export const GATE_PALETTES = [
  { key: "candy", label: "ממתקים", colors: ["#FF6B9D", "#FFC93C", "#3CC8D6", "#A98BFF"] },
  { key: "pastel", label: "פסטל", colors: ["#FF9EC4", "#9CC6FF", "#CBB6FF", "#FFD98A", "#8EE3E8"] },
  { key: "gold", label: "זהב ושמפניה", colors: ["#E8B93A", "#F2D58A", "#D9A441", "#FFFFFF", "#C9A24A"] },
  { key: "sea", label: "ים", colors: ["#3CC8D6", "#5B9CFF", "#8EE3E8", "#2F4BDB", "#FFFFFF"] },
  { key: "sunset", label: "שקיעה", colors: ["#FF8A5B", "#FFC93C", "#FF6B9D", "#A98BFF"] },
] as const;

export type GatePaletteKey = (typeof GATE_PALETTES)[number]["key"];

export const GATE_STAGE = { w: 800, h: 640, floor: 596 };
/** מספר הבלונים המרבי (שקיעת גלגלים: כל בלון הוא אלמנט בודד שמאנימים) */
export const GATE_MAX = 88;

export interface GateBalloon {
  x: number;
  y: number;
  r: number;
  rot: number;
  /** אינדקס הצבע בפלטה */
  ci: number;
}

export interface GateState {
  shape: GateShape;
  palette: GatePaletteKey;
  fullness: number; // 0..100
  seed: number;
}

export const countFor = (fullness: number) => Math.round(26 + (fullness / 100) * (GATE_MAX - 26));

function rng(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * פריסה אורגנית: גדלים משתנים (מעט גדולים, הרבה בינוניים, כמה קטנים),
 * סטיות קטנות מהקו, שכבת "מילוי" של בלונים קטנים סביב, וצבעים בלי חזרות סמוכות.
 */
export function layoutGate(shape: GateShape, fullness: number, seed: number, nColors: number): GateBalloon[] {
  const { w, floor } = GATE_STAGE;
  const rand = rng(seed * 7919 + GATE_SHAPES.findIndex((s) => s.key === shape) * 131 + 17);
  const n = countFor(fullness);
  const baseR = 47 - fullness * 0.21;
  const jit = (a: number) => (rand() - 0.5) * 2 * a;
  const size = () => {
    const q = rand();
    const m = q < 0.15 ? 1.38 : q < 0.7 ? 1 : 0.7;
    return baseR * m * (0.9 + rand() * 0.2);
  };

  const pts: { x: number; y: number; r: number }[] = [];
  const add = (x: number, y: number, r: number) => pts.push({ x, y, r });

  if (shape === "arch") {
    const main = Math.round(n * 0.62);
    const cx = w / 2;
    const rx = 285 + jit(8);
    const ry = 430;
    for (let i = 0; i < main; i++) {
      const th = Math.PI * (1 - i / (main - 1));
      add(cx + rx * Math.cos(th) + jit(14), floor - ry * Math.sin(th) + jit(14), size());
    }
    while (pts.length < n) {
      const th = Math.PI * (1 - rand());
      const off = (rand() - 0.5) * 78;
      add(cx + (rx + off) * Math.cos(th) + jit(8), floor - (ry + off * 1.15) * Math.sin(th) + jit(8), size() * 0.78);
    }
  }

  if (shape === "columns") {
    const cols = [w * 0.22, w * 0.78];
    const stackN = Math.round((n * 0.8) / 2);
    cols.forEach((sx, ci) => {
      const hFactor = ci ? 0.9 + rand() * 0.08 : 1;
      const avgR = baseR * 0.95;
      const step = Math.max(avgR * 0.95, Math.min(avgR * 1.55, ((floor - 120) * hFactor) / stackN));
      let y = floor - avgR * 1.2;
      for (let i = 0; i < stackN; i++) {
        const r = size();
        add(sx + jit(20), y + jit(5), r);
        y -= step * (0.85 + rand() * 0.3);
      }
      add(sx + jit(10), y - avgR * 0.4, baseR * 1.55);
    });
    while (pts.length < n) {
      const sx = cols[Math.floor(rand() * 2)];
      add(sx + (rand() < 0.5 ? -1 : 1) * (48 + rand() * 44), 150 + rand() * (floor - 260), size() * 0.7);
    }
  }

  if (shape === "garland") {
    const main = Math.round(n * 0.62);
    const curve = (t: number) => ({
      x: 70 + 660 * t,
      y: 470 - 200 * t + 74 * Math.sin(t * Math.PI * 2.3 + 0.4),
    });
    for (let i = 0; i < main; i++) {
      const t = i / (main - 1);
      const c = curve(t);
      add(c.x + jit(12), c.y + jit(12), size());
    }
    while (pts.length < n) {
      const t = rand();
      const c = curve(t);
      const a = rand() * Math.PI * 2;
      const d = 22 + rand() * 40;
      add(c.x + Math.cos(a) * d, c.y + Math.sin(a) * d, size() * 0.72);
    }
  }

  if (shape === "heart") {
    const main = Math.round(n * 0.62);
    const s = 16.5;
    const heart = (t: number, k: number) => ({
      x: w / 2 + 16 * Math.pow(Math.sin(t), 3) * s * k,
      y: 318 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * s * k,
    });
    for (let i = 0; i < main; i++) {
      const p = heart((i / main) * Math.PI * 2 + jit(0.04), 1);
      add(p.x + jit(10), p.y + jit(10), size());
    }
    while (pts.length < n) {
      const p = heart(rand() * Math.PI * 2, 0.3 + rand() * 0.55);
      add(p.x + jit(10), p.y + jit(10), size() * 0.72);
    }
  }

  // מגבילים לתוך הבמה ומחלקים צבעים בלי חזרה על שני הקודמים
  let l1 = -1;
  let l2 = -1;
  return pts.slice(0, n).map((p) => {
    const r = Math.max(14, p.r);
    let ci = Math.floor(rand() * nColors);
    for (let k = 0; k < 6 && (ci === l1 || ci === l2); k++) ci = Math.floor(rand() * nColors);
    l2 = l1;
    l1 = ci;
    return {
      x: Math.min(w - r, Math.max(r, p.x)),
      y: Math.min(floor - r * 1.2, Math.max(r * 1.3, p.y)),
      r,
      rot: jit(16),
      ci,
    };
  });
}

// ---- קישור שמכיל את התכנון (כך שברכה רואה בדיוק מה נבנה) ----

export const encodeGate = (s: GateState) => `${s.shape}.${s.palette}.${Math.round(s.fullness)}.${s.seed}`;

export function decodeGate(hash: string): GateState | null {
  const m = /^#gate=([a-z]+)\.([a-z]+)\.(\d{1,3})\.(\d{1,9})$/.exec(hash);
  if (!m) return null;
  const shape = GATE_SHAPES.find((x) => x.key === m[1])?.key;
  const palette = GATE_PALETTES.find((x) => x.key === m[2])?.key;
  if (!shape || !palette) return null;
  return { shape, palette, fullness: Math.min(100, Number(m[3])), seed: Number(m[4]) };
}

export function describeGate(s: GateState) {
  const shape = GATE_SHAPES.find((x) => x.key === s.shape)!.label;
  const pal = GATE_PALETTES.find((x) => x.key === s.palette)!.label;
  return { shape, pal, count: countFor(s.fullness) };
}

export function buildGateText(s: GateState, link: string) {
  const d = describeGate(s);
  return [
    "שלום ברכה!",
    "תכננתי באתר שער בלונים:",
    `צורה: ${d.shape}`,
    `צבעים: ${d.pal}`,
    `בערך ${d.count} בלונים`,
    "",
    `אפשר לראות בדיוק איך הוא נראה כאן: ${link}`,
    "",
    "אשמח לקבל הצעה.",
  ].join("\n");
}
