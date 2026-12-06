"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { COLORS } from "@/lib/content";
import { BalloonDefs, BalloonShape, type BalloonVariant } from "./balloonArt";

/** בלון לטקס מבריק עם קשר וחוט */
export function GlossBalloon({ color, className, variant = "line" }: { color: string; className?: string; variant?: BalloonVariant }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 100 170" className={className} aria-hidden="true" focusable="false" overflow="visible">
      <BalloonDefs colors={[color]} p={id} variant={variant} />
      <path d="M50 126C40 140 60 152 49 168" stroke="#2B2340" strokeOpacity="0.5" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <BalloonShape p={id} i={0} c={color} variant={variant} />
    </svg>
  );
}

const CONFETTI = [COLORS.pink, COLORS.sun, COLORS.aqua, COLORS.lilac, COLORS.coral, COLORS.sky];

/** פיצוץ: קונפטי, טבעת והמילה "פוף!" */
export function Burst({ x, y, color }: { x: number; y: number; color: string }) {
  const parts = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * Math.PI * 2 + Math.random() * 0.4;
        const d = 50 + Math.random() * 90;
        return {
          dx: Math.cos(a) * d,
          dy: Math.sin(a) * d + 30,
          rot: (Math.random() - 0.5) * 540,
          c: i % 3 === 0 ? color : CONFETTI[i % CONFETTI.length],
          w: 6 + Math.random() * 6,
          round: i % 2 === 0,
        };
      }),
    [color],
  );
  const shards = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const a = (i / 7) * Math.PI * 2 + Math.random() * 0.6;
        const d = 30 + Math.random() * 60;
        return {
          dx: Math.cos(a) * d,
          dy: Math.sin(a) * d + 70,
          rot: (Math.random() - 0.5) * 720,
          size: 14 + Math.random() * 12,
          poly: ["polygon(0 20%,70% 0,100% 55%,40% 100%)", "polygon(10% 0,100% 30%,60% 100%,0 70%)", "polygon(0 0,100% 40%,45% 100%)"][i % 3],
        };
      }),
    [],
  );
  if (typeof document === "undefined") return null;
  return createPortal(
    <div aria-hidden="true" data-burst className="pointer-events-none fixed z-[70]" style={{ left: x, top: y }}>
      <motion.span
        className="absolute -start-10 -top-10 block h-20 w-20 rounded-full border-4"
        style={{ borderColor: color }}
        initial={{ scale: 0.2, opacity: 0.9 }}
        animate={{ scale: 1.8, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
      {shards.map((sh, i) => (
        <motion.span
          key={`s${i}`}
          className="absolute block"
          style={{ width: sh.size, height: sh.size, background: color, clipPath: sh.poly, filter: "brightness(0.92)" }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          animate={{ x: sh.dx, y: sh.dy, opacity: 0, rotate: sh.rot }}
          transition={{ duration: 1.1, ease: [0.2, 0.6, 0.4, 1] }}
        />
      ))}
      {parts.map((p, i) => (
        <motion.span
          key={i}
          className="absolute block"
          style={{ width: p.w, height: p.round ? p.w : p.w * 1.8, background: p.c, borderRadius: p.round ? 999 : 2 }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
          animate={{ x: p.dx, y: p.dy, opacity: 0, rotate: p.rot, scale: 0.5 }}
          transition={{ duration: 0.9, ease: [0.15, 0.7, 0.3, 1] }}
        />
      ))}
      <motion.span
        className="absolute -start-8 -top-3 w-16 text-center font-display text-xl font-extrabold text-ink"
        initial={{ y: 0, opacity: 1, scale: 0.6 }}
        animate={{ y: -42, opacity: 0, scale: 1.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        פוף!
      </motion.span>
    </div>,
    document.body,
  );
}

/** בלון שאפשר לפוצץ בלחיצה, וחוזר אחרי רגע */
export function PoppableBalloon({
  color,
  className = "",
  style,
  tilt = 0,
  delay = 0,
}: {
  color: string;
  className?: string;
  style?: React.CSSProperties;
  tilt?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [popped, setPopped] = useState(false);
  const [burst, setBurst] = useState<{ x: number; y: number } | null>(null);
  const [round, setRound] = useState(0);

  const pop = () => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setBurst({ x: r.left + r.width / 2, y: r.top + r.height * 0.35 });
    setPopped(true);
    window.setTimeout(() => setBurst(null), 1000);
    window.setTimeout(() => {
      setPopped(false);
      setRound((n) => n + 1);
    }, 2400);
  };

  return (
    <div className={`absolute ${className}`} style={style}>
      {!popped && (
        <motion.button
          key={round}
          ref={ref}
          type="button"
          onClick={pop}
          aria-label="לפוצץ את הבלון"
          className="block h-full w-full cursor-pointer animate-bob"
          style={{ ["--r" as string]: `${tilt}deg`, animationDelay: `${delay}s` }}
          initial={round ? { scale: 0, y: 40 } : false}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 12 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
        >
          <GlossBalloon color={color} className="h-full w-full" />
        </motion.button>
      )}
      {burst && <Burst x={burst.x} y={burst.y} color={color} />}
    </div>
  );
}
