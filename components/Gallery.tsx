"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import BalloonScene from "./BalloonScene";
import Doodle from "./Doodles";
import Reveal from "./Reveal";
import { GALLERY, GALLERY_FILTERS, PALETTES, type GalleryFilter, type GalleryItem } from "@/lib/content";

/** בכתובת משנה (GitHub Pages) צריך להוסיף את הנתיב גם לתמונות */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const BG = ["bg-tint-pink", "bg-tint-aqua", "bg-tint-sun", "bg-tint-lilac", "bg-tint-sky"];
/** גבהים שונים, כמו בגלריית תמונות אמיתית */
const ASPECT = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]", "aspect-[5/4]", "aspect-[4/5]", "aspect-square"];

function Visual({ item, index, large = false }: { item: GalleryItem; index: number; large?: boolean }) {
  return (
    <div className={`absolute inset-0 ${BG[index % BG.length]}`}>
      {item.image ? (
        <Image
          src={`${BASE}${item.image}`}
          alt={item.alt}
          fill
          sizes={large ? "90vw" : "(max-width: 768px) 50vw, 33vw"}
          className="object-cover"
          loading={large ? "eager" : "lazy"}
        />
      ) : (
        <BalloonScene fit="contain" kind={item.scene} palette={PALETTES[item.palette]} seed={item.seed} className="absolute inset-[4%] h-[92%] w-[92%]" />
      )}
    </div>
  );
}

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const lastFocus = useRef<HTMLElement | null>(null);

  const items = filter === "all" ? GALLERY : GALLERY.filter((g) => g.category === filter);

  const open = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setActive(i);
  };
  const close = useCallback(() => {
    setActive(null);
    lastFocus.current?.focus();
  }, []);

  return (
    <section id="gallery" className="relative py-16 md:py-24">
      <Doodle kind="star" color="#A98BFF" className="absolute end-[8%] top-16 h-10 w-10 rotate-6 max-md:hidden" />
      <Doodle kind="heart" color="#FFC93C" className="absolute start-[9%] top-24 h-10 w-10 -rotate-12 max-md:hidden" />
      <div className="wrap">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-4xl md:text-6xl">מהאירועים שלי</h2>
          <p className="mt-3 text-lg text-ink-soft">לחצו על תמונה כדי להגדיל</p>
        </Reveal>

        <Reveal className="mb-10">
          <div role="group" aria-label="סינון לפי סוג אירוע" className="flex flex-wrap justify-center gap-2.5">
            {GALLERY_FILTERS.map((f) => {
              const on = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(f.key)}
                  className={`sketch-chip border-2 border-ink px-5 py-2.5 font-bold transition-all duration-200 ${
                    on ? "bg-pop text-ink" : "bg-white text-ink hover:bg-tint-pink"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="columns-2 gap-4 md:columns-3 md:gap-5">
          {items.map((item, i) => (
            <motion.div
              key={`${filter}-${item.id}`}
              initial={reduce ? false : { opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.4), ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 break-inside-avoid md:mb-5"
            >
              <button
                type="button"
                onClick={() => open(i)}
                aria-label={`הגדלת תמונה: ${item.title}`}
                className="group sketch-card relative block w-full overflow-hidden border-[2.5px] border-ink bg-white transition-all duration-300 hover:-translate-y-1 hover:-rotate-1"
              >
                <div className={`relative ${ASPECT[i % ASPECT.length]}`}>
                  <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                    <Visual item={item} index={i} />
                  </div>
                </div>
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 via-ink/15 to-transparent p-3 pt-8 md:p-4 md:pt-12 text-start font-display text-sm font-bold text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 max-md:opacity-100 md:text-base">
                  {item.title}
                </span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>{active !== null && items[active] && <Lightbox items={items} index={active} onIndex={setActive} onClose={close} />}</AnimatePresence>
    </section>
  );
}

function Lightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: GalleryItem[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const item = items[index];
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex]);
  const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // בעברית (RTL) "הבא" הוא שמאלה
      else if (e.key === "ArrowLeft") next();
      else if (e.key === "ArrowRight") prev();
      else if (e.key === "Tab" && dialogRef.current) {
        const f = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button"));
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, onClose]);

  const btn = "grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-white text-ink transition hover:scale-110";

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-ink/80 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[4/5] overflow-hidden sketch-card border-[3px] border-ink">
          <Visual item={item} index={index} large />
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 text-cream">
          <button type="button" onClick={prev} aria-label="התמונה הקודמת" className={btn}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <div className="text-center">
            <p className="font-display text-lg font-bold">{item.title}</p>
            <p dir="ltr" className="text-sm font-bold text-sun" aria-live="polite">
              {index + 1} / {items.length}
            </p>
          </div>
          <button type="button" onClick={next} aria-label="התמונה הבאה" className={btn}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="סגירה"
          className="absolute -top-3 end-2 grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-pop text-ink transition hover:rotate-90"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </motion.div>
    </motion.div>
  );
}
