"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import { BODY, KNOT } from "./balloonArt";
import { Button, MailIcon, PhoneIcon } from "./ui";
import {
  GATE_MAX,
  GATE_PALETTES,
  GATE_SHAPES,
  GATE_STAGE,
  buildGateText,
  decodeGate,
  describeGate,
  encodeGate,
  layoutGate,
  type GateShape,
  type GateState,
} from "@/lib/gate";
import { SITE } from "@/lib/content";

const INK = "#2B2340";

/** הבלון עצמו (מתווה דיו + מילוי שקוף), כמו בשאר האתר */
function Glyph({ c }: { c: string }) {
  return (
    <>
      <path d={KNOT} fill={INK} />
      <path d={BODY} fill={c} fillOpacity="0.28" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M62 30C74 40 80 58 72 78M70 24C84 38 90 60 80 84" fill="none" stroke={c} strokeWidth="4" strokeLinecap="round" opacity="0.85" />
      <path d="M22 36C23 26 29 17 37 13" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    </>
  );
}

const glyphString = (c: string) =>
  `<path d="${KNOT}" fill="${INK}"/><path d="${BODY}" fill="${c}" fill-opacity=".28" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>` +
  `<path d="M62 30C74 40 80 58 72 78M70 24C84 38 90 60 80 84" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" opacity=".85"/>` +
  `<path d="M22 36C23 26 29 17 37 13" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;

const FLOOR = (
  <>
    <ellipse cx="400" cy="604" rx="330" ry="9" fill={INK} opacity="0.07" />
    <path d="M36 600C180 592 380 608 560 598S740 602 764 598" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
  </>
);

/** מחזיר SVG מלא (כטקסט) לשמירה כתמונה */
function buildSvg(balloons: ReturnType<typeof layoutGate>, colors: readonly string[], over: Record<number, number>, caption: string) {
  const { w, h } = GATE_STAGE;
  const body = balloons
    .map((b, i) => {
      const c = colors[over[i] ?? b.ci];
      return `<g transform="translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${b.rot.toFixed(1)}) scale(${(b.r / 46).toFixed(3)}) translate(-50 -58)">${glyphString(c)}</g>`;
    })
    .join("");
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 2}" height="${h * 2}">` +
    `<rect width="${w}" height="${h}" fill="#FFFAF3"/>` +
    `<ellipse cx="400" cy="604" rx="330" ry="9" fill="${INK}" opacity=".07"/>` +
    `<path d="M36 600C180 592 380 608 560 598S740 602 764 598" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>` +
    body +
    `<text x="${w - 24}" y="${h - 14}" text-anchor="end" font-family="Arial, sans-serif" font-size="20" fill="${INK}" opacity=".65">${caption}</text>` +
    `</svg>`
  );
}

function ShapeIcon({ kind }: { kind: GateShape }) {
  const p = { fill: "none", stroke: INK, strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg viewBox="0 0 48 40" className="h-9 w-11" aria-hidden="true">
      {kind === "arch" && <path d="M8 36V22a16 16 0 0 1 32 0v14" {...p} />}
      {kind === "columns" && (
        <>
          <path d="M10 36V10M16 36V14" {...p} />
          <path d="M32 36V14M38 36V10" {...p} />
        </>
      )}
      {kind === "garland" && <path d="M5 28c8-14 14 10 22-4s12-8 16-14" {...p} />}
      {kind === "heart" && <path d="M24 35C9 25 6 17 11 12c4-3 9-1 13 4 4-5 9-7 13-4 5 5 2 13-13 23z" {...p} />}
    </svg>
  );
}

const SPRING = "cubic-bezier(.22,1.25,.36,1)";

export default function GateDesigner() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-25% 0px" });

  const [state, setState] = useState<GateState>({ shape: "arch", palette: "candy", fullness: 55, seed: 7 });
  const [over, setOver] = useState<Record<number, number>>({});
  const [started, setStarted] = useState(false);
  const [toast, setToast] = useState("");

  const pal = GATE_PALETTES.find((p) => p.key === state.palette)!;
  const colors = pal.colors;
  const balloons = useMemo(() => layoutGate(state.shape, state.fullness, state.seed, colors.length), [state.shape, state.fullness, state.seed, colors.length]);
  const info = describeGate(state);

  useEffect(() => {
    if (inView) setStarted(true);
  }, [inView]);

  // קישור שמכיל תכנון: פותח את הדף עם השער שנבנה
  useEffect(() => {
    const d = decodeGate(window.location.hash);
    if (d) {
      setState(d);
      setStarted(true);
      window.setTimeout(() => document.getElementById("designer")?.scrollIntoView({ behavior: "smooth" }), 300);
    }
  }, []);

  const patch = (p: Partial<GateState>, resetPaint = true) => {
    setState((s) => ({ ...s, ...p }));
    if (resetPaint) setOver({});
  };

  const flash = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2600);
  }, []);

  const link = () => `${window.location.origin}${window.location.pathname}#gate=${encodeGate(state)}`;

  const svgBlob = () => {
    const svg = buildSvg(balloons, colors, over, "ברכה שטיינמץ - עיצובי בלונים");
    return new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  };

  const toPng = (): Promise<Blob | null> =>
    new Promise((resolve) => {
      const url = URL.createObjectURL(svgBlob());
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        c.width = GATE_STAGE.w * 2;
        c.height = GATE_STAGE.h * 2;
        c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob((b) => resolve(b), "image/png");
      };
      img.onerror = () => resolve(null);
      img.src = url;
    });

  const savePng = async () => {
    const blob = await toPng();
    if (!blob) return flash("לא הצלחנו ליצור תמונה, נסו שוב");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "gate-balloons.png";
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    flash("התמונה נשמרה");
  };

  const send = async () => {
    const text = buildGateText(state, link());
    if (SITE.email) {
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("תכנון שער בלונים")}&body=${encodeURIComponent(text)}`;
      return;
    }
    if (navigator.share) {
      try {
        await navigator.share({ title: "תכנון שער בלונים", text });
        return;
      } catch {
        /* המשתמש ביטל */
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      flash("הועתק! אפשר להדביק ולשלוח");
    } catch {
      flash("לא הצלחנו להעתיק");
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(link());
      flash("הקישור הועתק");
    } catch {
      flash("לא הצלחנו להעתיק");
    }
  };

  const transition = reduce ? "none" : `transform 950ms ${SPRING}, opacity 400ms ease`;

  return (
    <section id="designer" ref={sectionRef} className="relative py-16 md:py-24">
      <div className="wrap">
        <Reveal className="mx-auto mb-8 max-w-2xl text-center md:mb-12">
          <h2 className="text-4xl md:text-6xl">
            בנו שער <span className="text-berry">משלכם</span>
          </h2>
          <p className="mt-3 text-lg text-ink-soft">בחרו צורה וצבעים ותראו אותו נבנה. כשהוא מוכן, שלחו אותו לברכה.</p>
        </Reveal>

        <div className="grid items-start gap-6 md:grid-cols-[1.35fr_0.65fr] md:gap-10">
          {/* הבמה */}
          <div className="sticky top-[4.25rem] z-20 md:top-24">
            <div className="sketch-card overflow-hidden border-[2.5px] border-ink bg-cream">
              <svg
                viewBox={`0 0 ${GATE_STAGE.w} ${GATE_STAGE.h}`}
                className="block h-auto w-full touch-manipulation"
                role="img"
                aria-label={`שער בלונים בצורת ${info.shape}, בצבעי ${info.pal}, בערך ${info.count} בלונים`}
              >
                {FLOOR}
                {Array.from({ length: GATE_MAX }, (_, i) => {
                  const b = balloons[i];
                  const active = started && Boolean(b);
                  const tf = active
                    ? `translate(${b.x}px, ${b.y}px) rotate(${b.rot}deg) scale(${b.r / 46}) translate(-50px, -58px)`
                    : `translate(400px, 720px) rotate(0deg) scale(0) translate(-50px, -58px)`;
                  const ci = b ? over[i] ?? b.ci : 0;
                  return (
                    <g
                      key={i}
                      style={{
                        transform: tf,
                        opacity: active ? 1 : 0,
                        transition,
                        transitionDelay: reduce ? "0ms" : `${Math.min(i * 14, 650)}ms`,
                        cursor: active ? "pointer" : "default",
                      }}
                      onClick={active ? () => setOver((o) => ({ ...o, [i]: ((o[i] ?? b.ci) + 1) % colors.length })) : undefined}
                    >
                      <g
                        key={`${state.palette}-${ci}`}
                        className={active && !reduce ? "gate-pop" : undefined}
                        style={{ animationDelay: `${Math.min(i * 14, 650)}ms` }}
                      >
                        <Glyph c={colors[ci]} />
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>
            <p className="mt-2 text-center font-display text-sm font-bold text-ink-soft">לחצו על בלון כדי להחליף לו צבע</p>
          </div>

          {/* הבקרים */}
          <div className="space-y-7">
            <div>
              <h3 className="mb-3 text-2xl">1. איזה שער?</h3>
              <div className="grid grid-cols-4 gap-2 md:grid-cols-2">
                {GATE_SHAPES.map((s) => {
                  const on = state.shape === s.key;
                  return (
                    <button
                      key={s.key}
                      type="button"
                      aria-pressed={on}
                      onClick={() => patch({ shape: s.key })}
                      className={`sketch-chip flex flex-col items-center gap-0.5 border-2 border-ink px-2 py-2 font-bold transition-all ${on ? "bg-pop" : "bg-white hover:bg-tint-pink"}`}
                    >
                      <ShapeIcon kind={s.key} />
                      <span className="text-sm">{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-2xl">2. אילו צבעים?</h3>
              <div className="flex flex-wrap gap-3">
                {GATE_PALETTES.map((p) => {
                  const on = state.palette === p.key;
                  const g = `conic-gradient(${p.colors.map((c, i) => `${c} ${(i / p.colors.length) * 360}deg ${((i + 1) / p.colors.length) * 360}deg`).join(",")})`;
                  return (
                    <button
                      key={p.key}
                      type="button"
                      aria-pressed={on}
                      aria-label={p.label}
                      onClick={() => patch({ palette: p.key })}
                      className="group flex flex-col items-center gap-1"
                    >
                      <span
                        className={`block h-12 w-12 rounded-full border-[2.5px] border-ink transition-transform ${on ? "scale-110 ring-4 ring-pop/60" : "group-hover:scale-105"}`}
                        style={{ background: g }}
                      />
                      <span className="text-xs font-bold">{p.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="mb-1 text-2xl">3. כמה מלא?</h3>
              <input
                type="range"
                min={0}
                max={100}
                value={state.fullness}
                onChange={(e) => patch({ fullness: Number(e.target.value) }, false)}
                aria-label="כמה בלונים"
                aria-valuetext={`בערך ${info.count} בלונים`}
                className="h-3 w-full cursor-pointer accent-pop"
              />
              <div className="flex justify-between text-sm font-bold text-ink-soft">
                <span>מינימלי</span>
                <span>בערך {info.count} בלונים</span>
                <span>עמוס</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => patch({ seed: Math.floor(Math.random() * 1e6) })}
              className="sketch-chip inline-flex items-center gap-2 border-2 border-ink bg-sun px-5 py-2.5 font-bold transition-all hover:-rotate-1 active:scale-95"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5" />
              </svg>
              ערבבו לי (קומפוזיציה אחרת)
            </button>

            <div className="sketch-card border-[2.5px] border-ink bg-white p-5">
              <p className="font-display text-xl font-bold">
                השער שלי: {info.shape} · {info.pal}
              </p>
              <p className="text-ink-soft">בערך {info.count} בלונים</p>
              <div className="mt-4 flex flex-col gap-3">
                <Button onClick={send} icon={<MailIcon />}>
                  {SITE.email ? "שלחו את התכנון לברכה" : "שתפו / שלחו את התכנון"}
                </Button>
                <div className="grid grid-cols-2 gap-3">
                  <Button onClick={savePng} variant="ghost" className="!px-3">
                    שמרו תמונה
                  </Button>
                  <Button onClick={copyLink} variant="ghost" className="!px-3">
                    העתיקו קישור
                  </Button>
                </div>
                <Button href={`tel:+${SITE.phoneIntl}`} variant="sun" icon={<PhoneIcon />}>
                  או התקשרו לברכה
                </Button>
              </div>
              <p className="mt-3 min-h-[1.5rem] text-center text-sm font-bold text-berry" aria-live="polite">
                {toast}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
