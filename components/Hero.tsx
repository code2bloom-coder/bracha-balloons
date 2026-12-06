"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PoppableBalloon } from "./balloons";
import Doodle from "./Doodles";
import { ArrowLeft, Button, PhoneIcon, Squiggle } from "./ui";
import { COLORS, SITE } from "@/lib/content";

/** מיקום וגודל כל בלון באשכול (באחוזים מהמסגרת) */
const CLUSTER = [
  { color: COLORS.pink, left: "4%", top: "10%", w: "40%", tilt: -6, delay: 0 },
  { color: COLORS.sun, left: "46%", top: "0%", w: "36%", tilt: 5, delay: 0.7 },
  { color: COLORS.aqua, left: "56%", top: "26%", w: "38%", tilt: -4, delay: 1.4 },
  { color: COLORS.lilac, left: "14%", top: "36%", w: "34%", tilt: 7, delay: 2.1 },
  { color: COLORS.coral, left: "31%", top: "16%", w: "28%", tilt: -3, delay: 2.8 },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" className="relative pb-10 pt-28 md:pb-16 md:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Doodle kind="star" color="#FFC93C" className="absolute start-[46%] top-[22%] h-9 w-9 rotate-12 max-md:hidden" />
        <Doodle kind="heart" color="#FF6B9D" className="absolute end-[4%] top-[34%] h-10 w-10 -rotate-12 max-md:hidden" />
        <Doodle kind="swirl" color="#3CC8D6" className="absolute bottom-[8%] start-[45%] h-12 w-12 max-md:hidden" />
        <Doodle kind="dots" color="#A98BFF" className="absolute start-[3%] top-[26%] h-12 w-12" />
        <Doodle kind="cloud" className="absolute end-[10%] top-[16%] h-14 w-14 max-md:hidden" />
      </div>
      <div className="wrap grid items-center gap-8 md:grid-cols-2 md:gap-6">
        <div className="text-center md:text-start">
          <motion.h1 {...rise(0.05)} className="text-[2.9rem] sm:text-6xl lg:text-7xl">
            <span className="sr-only">ברכה שטיינמץ – עיצובי בלונים לאירועים. </span>
            בלונים שגורמים
            <br />
            לשמחה{" "}
            <span className="relative inline-block text-berry">
              לעוף
              <Squiggle className="absolute inset-x-0 -bottom-2.5 h-3 w-full md:-bottom-3.5 md:h-4" />
            </span>
          </motion.h1>

          <motion.p {...rise(0.15)} className="mx-auto mt-8 max-w-md text-xl text-ink-soft md:mx-0">
            היי, אני ברכה! אני מעצבת בלונים לימי הולדת, בר ובת מצווה, חתונות, בריתות ואירועי חברות. תציצו איך זה נראה אצלי.
          </motion.p>

          <motion.div {...rise(0.25)} className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center md:justify-start">
            <Button href="#gallery" icon={<ArrowLeft />} className="w-full sm:w-auto">
              לגלריה
            </Button>
            <Button href={`tel:+${SITE.phoneIntl}`} variant="ghost" icon={<PhoneIcon />} className="w-full sm:w-auto">
              התקשרו אליי
            </Button>
          </motion.div>
        </div>

        {/* אשכול בלונים שאפשר לפוצץ */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mb-8 aspect-square w-full max-w-md"
        >
          {CLUSTER.map((b) => (
            <PoppableBalloon
              key={b.color}
              color={b.color}
              tilt={b.tilt}
              delay={b.delay}
              style={{ left: b.left, top: b.top, width: b.w, aspectRatio: "100 / 170" }}
            />
          ))}
          <p className="absolute -bottom-7 start-0 -rotate-6 font-display text-lg font-bold text-berry">
            נסו ללחוץ על בלון!
            <svg viewBox="0 0 60 30" className="ms-2 inline h-6 w-12 -scale-x-100 align-middle" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M2 24C16 4 36 2 56 14M46 4l11 10-14 3" />
            </svg>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
