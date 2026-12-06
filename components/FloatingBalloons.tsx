"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Burst, GlossBalloon } from "./balloons";
import { COLORS } from "@/lib/content";

const PALETTE = [COLORS.pink, COLORS.sun, COLORS.aqua, COLORS.lilac, COLORS.coral, COLORS.sky];
const rand = (a: number, b: number) => a + Math.random() * (b - a);

interface Spec {
  id: number;
  x: number;
  size: number;
  color: string;
  dur: number;
  offset: number;
  autoPop: number | null;
  sway: number;
  interactive: boolean;
}

/** בלון אחד שעולה מלמטה למעלה. חלק מתפוצצים לבד באמצע הדרך, ואפשר גם ללחוץ */
function Slot() {
  const [spec, setSpec] = useState<Spec | null>(null);
  const [burst, setBurst] = useState<{ x: number; y: number; color: string } | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const specRef = useRef<Spec | null>(null);
  specRef.current = spec;

  const spawn = useCallback((initial: boolean) => {
    const dur = rand(18, 30);
    const small = window.innerWidth < 640;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setSpec({
      id: Math.random(),
      x: rand(2, 92),
      size: rand(46, 92) * (small ? 0.62 : 1),
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      dur,
      offset: initial ? rand(0, dur * 0.8) : 0,
      autoPop: Math.random() < 0.5 ? rand(0.3, 0.85) : null,
      sway: rand(3, 5.5),
      interactive: !coarse,
    });
  }, []);

  const pop = useCallback(() => {
    const s = specRef.current;
    const r = ref.current?.getBoundingClientRect();
    if (!s || !r) return;
    setBurst({ x: r.left + r.width / 2, y: r.top + r.height * 0.35, color: s.color });
    setSpec(null);
    window.setTimeout(() => setBurst(null), 1000);
    window.setTimeout(() => spawn(false), rand(1500, 4500));
  }, [spawn]);

  useEffect(() => {
    const t = window.setTimeout(() => spawn(true), rand(0, 600));
    return () => window.clearTimeout(t);
  }, [spawn]);

  // פיצוץ עצמי באמצע הטיסה
  useEffect(() => {
    if (!spec || spec.autoPop === null) return;
    const remaining = spec.dur * spec.autoPop - spec.offset;
    if (remaining <= 0.5) return;
    const t = window.setTimeout(pop, remaining * 1000);
    return () => window.clearTimeout(t);
  }, [spec, pop]);

  return (
    <>
      {spec && (
        <div
          ref={ref}
          key={spec.id}
          aria-hidden="true"
          data-floating-balloon
          className="pointer-events-none fixed z-40 will-change-transform"
          style={{
            left: `${spec.x}%`,
            bottom: -spec.size * 1.7,
            width: spec.size,
            animation: `rise ${spec.dur}s linear ${-spec.offset}s forwards`,
          }}
          onAnimationEnd={(e) => {
            if (e.target !== e.currentTarget) return;
            setSpec(null);
            window.setTimeout(() => spawn(false), rand(500, 3000));
          }}
        >
          <div
            className={spec.interactive ? "pointer-events-auto cursor-pointer" : "pointer-events-none"}
            style={{ animation: `sway ${spec.sway}s ease-in-out infinite alternate` }}
            onPointerDown={pop}
          >
            <GlossBalloon color={spec.color} className="block h-auto w-full drop-shadow-[0_8px_8px_rgba(43,35,64,0.15)]" />
          </div>
        </div>
      )}
      {burst && <Burst x={burst.x} y={burst.y} color={burst.color} />}
    </>
  );
}

export default function FloatingBalloons() {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(window.innerWidth < 640 ? 4 : 9);
  }, []);

  if (reduce || !count) return null;
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <Slot key={i} />
      ))}
    </>
  );
}
