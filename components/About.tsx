import BalloonScene from "./BalloonScene";
import Doodle from "./Doodles";
import Reveal from "./Reveal";
import { Wave } from "./ui";
import { ABOUT_FACTS, PALETTES } from "@/lib/content";

export default function About() {
  return (
    <section id="about">
      <Wave color="#FFE3EC" />
      <div className="-mt-px bg-tint-pink pb-16 pt-6 md:pb-24">
        <div className="wrap grid items-center gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <Reveal className="relative mx-auto w-full max-w-sm">
            {/* כאן אפשר להחליף בתמונה של ברכה (next/image עם אותה צורה) */}
            <div
              className="aspect-[4/5] overflow-hidden border-[3px] border-ink bg-white"
              style={{ borderRadius: "58% 42% 48% 52% / 46% 52% 48% 54%" }}
            >
              <BalloonScene kind="cluster" palette={PALETTES.birthday} seed={9} fit="contain" className="h-full w-full p-4" />
            </div>
            <p className="absolute -bottom-3 start-0 -rotate-6 sketch-chip border-2 border-ink bg-sun px-4 py-1.5 font-display text-lg font-extrabold">ברכה</p>
            <Doodle kind="star" color="#FF6B9D" className="absolute -end-4 -top-3 h-10 w-10 rotate-12" />
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="text-4xl md:text-6xl">
              היי, אני <span className="text-berry">ברכה</span>
            </h2>
            <div className="mt-6 space-y-4 text-lg text-ink-soft">
              <p>
                אני מעצבת בלונים לאירועים כבר למעלה מעשור. הכול התחיל בעיצוב יום ההולדת של הילדים בבית, והמחמאות של האורחים הפכו לתחביב, ואחר כך למקצוע ולאהבה.
              </p>
              <p>
                אני אוהבת צבעים עשירים, קשתות אורגניות ופרטים קטנים. לא מאמינה בתבניות מוכנות: כל אירוע מתחיל מהשיחה איתכם ומהצבעים שאתם אוהבים.
              </p>
            </div>
            <ul className="mt-7 space-y-3">
              {ABOUT_FACTS.map((f, i) => (
                <li key={f} className="flex items-center gap-3 font-bold">
                  <span aria-hidden="true" className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${["bg-pop", "bg-sun", "bg-aqua"][i % 3]}`}>
                    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="#2B2340" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 10.5l4 4 8-9" />
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
