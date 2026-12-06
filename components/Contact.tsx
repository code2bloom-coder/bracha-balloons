"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import Doodle from "./Doodles";
import { Button, MailIcon, PhoneIcon, Wave } from "./ui";
import { EVENT_TYPES, SITE, type EventKey } from "@/lib/content";
import { buildMailto } from "@/lib/contact";

export default function Contact() {
  const [event, setEvent] = useState<EventKey | "">("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const hasEmail = Boolean(SITE.email);
  const mailUrl = buildMailto({ event, name: name.trim(), message: message.trim() });
  const tel = `tel:+${SITE.phoneIntl}`;

  return (
    <section id="contact" className="relative">
      <Wave color="#FFF0C2" />
      <div className="relative -mt-px bg-tint-sun pb-16 pt-6 md:pb-24">
        <Doodle kind="swirl" color="#FF6B9D" className="absolute end-[6%] top-10 h-12 w-12 max-md:hidden" />
        <Doodle kind="star" color="#3CC8D6" className="absolute bottom-10 start-[5%] h-10 w-10 -rotate-12 max-md:hidden" />
        <div className="wrap grid items-start gap-12 md:grid-cols-2 md:gap-14">
          <Reveal>
            <h2 className="text-4xl md:text-6xl">
              בואו נדבר
              <br />
              על <span className="text-berry">השמחה שלכם</span>
            </h2>
            <p className="mt-4 max-w-md text-lg text-ink-soft">
              {hasEmail ? "הכי נוח להרים טלפון או לכתוב לי מייל. אני עונה בשמחה." : "הכי נוח להרים טלפון. אני עונה בשמחה."}
            </p>

            <ul className="mt-8 space-y-4">
              <li>
                <a href={tel} className="group inline-flex items-center gap-3 text-2xl font-bold">
                  <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-pop transition-transform group-hover:scale-110">
                    <PhoneIcon className="h-6 w-6" />
                  </span>
                  <span dir="ltr">{SITE.phoneDisplay}</span>
                </a>
              </li>
              {hasEmail && (
                <li>
                  <a href={`mailto:${SITE.email}`} className="group inline-flex items-center gap-3 text-lg font-bold">
                    <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-white transition-transform group-hover:scale-110">
                      <MailIcon className="h-6 w-6" />
                    </span>
                    <span dir="ltr">{SITE.email}</span>
                  </a>
                </li>
              )}
            </ul>

            <div className="mt-8">
              <p className="font-display text-lg font-bold">שעות פעילות</p>
              <ul className="mt-2 space-y-1 text-ink-soft">
                {SITE.hours.map((h) => (
                  <li key={h.days} className="flex max-w-xs justify-between gap-4">
                    <span>{h.days}</span>
                    <span dir="ltr" className="font-bold text-ink">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            {hasEmail ? (
              <div className="sketch-card border-[2.5px] border-ink bg-white p-6 sm:p-8">
                <h3 className="text-2xl md:text-3xl">ספרו לי על החגיגה</h3>
                <p className="mt-1 text-ink-soft">ההודעה נפתחת באפליקציית המייל שלכם, מוכנה לשליחה.</p>

                <fieldset className="mt-5">
                  <legend className="mb-2 font-bold">איזה אירוע?</legend>
                  <div className="flex flex-wrap gap-2">
                    {EVENT_TYPES.map((t) => {
                      const on = event === t.key;
                      return (
                        <button
                          key={t.key}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setEvent(on ? "" : t.key)}
                          className={`sketch-chip border-2 border-ink px-4 py-2.5 font-bold transition-all duration-200 ${on ? "bg-pop" : "bg-white hover:bg-tint-pink"}`}
                        >
                          {t.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="mt-5 space-y-3">
                  <label className="block">
                    <span className="mb-1 block font-bold">
                      השם שלכם <span className="font-medium text-ink-soft">(לא חובה)</span>
                    </span>
                    <input className="field !bg-cream" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="איך קוראים לכם?" />
                  </label>
                  <label className="block">
                    <span className="mb-1 block font-bold">
                      משהו שחשוב לי לדעת <span className="font-medium text-ink-soft">(לא חובה)</span>
                    </span>
                    <textarea rows={3} className="field !bg-cream resize-y" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="תאריך, מקום, צבעים שאתם אוהבים, מספר טלפון לחזרה..." />
                  </label>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button href={mailUrl ?? undefined} icon={<MailIcon />} className="sm:flex-1">
                    שלחו במייל
                  </Button>
                  <Button href={tel} variant="ghost" icon={<PhoneIcon className="h-5 w-5" />} className="shadow-none ring-2 ring-ink/10 sm:flex-1">
                    התקשרו
                  </Button>
                </div>
              </div>
            ) : (
              <div className="sketch-card border-[2.5px] border-ink bg-white p-8 text-center sm:p-10">
                <h3 className="text-2xl md:text-3xl">רוצים הצעת מחיר?</h3>
                <p className="mx-auto mt-2 max-w-xs text-ink-soft">ספרו לי איזה אירוע, מתי ואיפה, ואחזור אליכם עם רעיונות והצעה.</p>
                <p dir="ltr" className="mt-6 font-display text-4xl font-extrabold md:text-5xl">
                  {SITE.phoneDisplay}
                </p>
                <Button href={tel} icon={<PhoneIcon />} className="mt-6 w-full sm:w-auto">
                  התקשרו עכשיו
                </Button>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
