import { useId } from "react";
import { BalloonDefs, BalloonShape, type BalloonVariant } from "./balloonArt";

export type SceneKind = "arch" | "cluster" | "garland" | "heart" | "column";

interface Props {
  kind: SceneKind;
  palette: string[];
  seed?: number;
  className?: string;
  /** cover: ממלא את המסגרת (חותך). contain: מציג את כל האיור */
  fit?: "cover" | "contain";
  variant?: BalloonVariant;
}

interface B {
  x: number;
  y: number;
  r: number;
  c: string;
  rot: number;
}

function rng(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;
function layout(kind: SceneKind, palette: string[], seed: number) {
  const rand = rng(seed);
  let last = -1;
  const pick = () => {
    let i = Math.floor(rand() * palette.length);
    if (i === last) i = (i + 1) % palette.length;
    last = i;
    return palette[i];
  };
  const balloons: B[] = [];
  const strings: string[] = [];
  const add = (x: number, y: number, r: number) =>
    balloons.push({ x: r1(x), y: r1(y), r: r1(r), c: pick(), rot: r1((rand() - 0.5) * 22) });

  if (kind === "arch") {
    const n = 20;
    for (let i = 0; i < n; i++) {
      const th = Math.PI - (i / (n - 1)) * Math.PI;
      add(200 + 150 * Math.cos(th), 445 - 330 * Math.sin(th), 31 + rand() * 11);
    }
    for (let i = 0; i < 14; i++) {
      const th = Math.PI - ((i + 0.5) / 14) * Math.PI;
      add(200 + 126 * Math.cos(th) + (rand() - 0.5) * 12, 440 - 296 * Math.sin(th) + (rand() - 0.5) * 12, 21 + rand() * 8);
    }
  }

  if (kind === "cluster") {
    const cx = 200;
    const base = 452;
    const spots: [number, number, number][] = [
      [200, 130, 58], [124, 178, 50], [276, 176, 50], [200, 240, 56],
      [98, 274, 42], [302, 272, 42], [150, 312, 38], [252, 314, 38], [200, 78, 34],
    ];
    spots.forEach(([x, y, r]) => add(x + (rand() - 0.5) * 8, y + (rand() - 0.5) * 8, r));
    balloons.forEach((b) => {
      const sy = b.y + b.r * 1.46;
      const mx = (b.x + cx) / 2 + (rand() - 0.5) * 40;
      strings.push(`M${b.x} ${r1(sy)} Q${r1(mx)} ${r1((sy + base) / 2)} ${cx} ${base}`);
    });
  }

  if (kind === "garland") {
    const n = 24;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const big = i % 3 === 0;
      add(
        14 + 372 * t + (rand() - 0.5) * 8,
        360 - 170 * t + 55 * Math.sin(t * Math.PI * 2.4) + (rand() - 0.5) * 10,
        big ? 42 + rand() * 8 : 26 + rand() * 9,
      );
    }
    for (let i = 0; i < 10; i++) {
      const t = rand();
      add(14 + 372 * t, 360 - 170 * t + 55 * Math.sin(t * Math.PI * 2.4) + (rand() - 0.5) * 60, 14 + rand() * 8);
    }
  }

  if (kind === "heart") {
    const n = 26;
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      add(200 + x * 10.2, 215 - y * 10.2, 27 + rand() * 6);
    }
    for (let i = 0; i < 8; i++) {
      const t = rand() * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3) * 0.5;
      const y = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.5;
      add(200 + x * 10.2, 225 - y * 10.2, 18 + rand() * 5);
    }
  }

  if (kind === "column") {
    [120, 280].forEach((cx, ci) => {
      for (let i = 0; i < 7; i++) {
        const r = 40 - i * 2.2;
        add(cx + (i % 2 ? 7 : -7), 440 - i * 50 * (ci ? 0.88 : 1), r);
      }
    });
    add(200, 175, 58);
    add(168, 120, 30);
    add(236, 112, 30);
    add(200, 66, 26);
  }

  return { balloons, strings };
}

/** איור בלונים מבריק (מחליף תמונות עד שיהיו תמונות אמיתיות) */
export default function BalloonScene({ kind, palette, seed = 1, className, fit = "cover", variant = "line" }: Props) {
  const uid = useId().replace(/:/g, "");
  const { balloons, strings } = layout(kind, palette, seed);
  const colors = Array.from(new Set(palette));

  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio={fit === "cover" ? "xMidYMid slice" : "xMidYMid meet"}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <BalloonDefs colors={colors} p={uid} variant={variant} />

      {kind === "cluster" &&
        strings.map((d, i) => <path key={i} d={d} fill="none" stroke="#2B2340" strokeOpacity="0.35" strokeWidth="1.6" strokeLinecap="round" />)}
      {kind === "cluster" && (
        <path d="M200 450c-20 8-30 20-22 36M200 450c20 8 30 20 22 36" stroke="#FF6B9D" strokeWidth="4" strokeLinecap="round" fill="none" />
      )}

      <g filter={variant === "line" || variant === "watercolor" ? `url(#${uid}f)` : undefined}>
      {balloons.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.rot}) scale(${r1(b.r / 46)}) translate(-50 -58)`}>
          <BalloonShape p={uid} i={colors.indexOf(b.c)} c={b.c} variant={variant} filtered={false} />
        </g>
      ))}
      </g>
    </svg>
  );
}
