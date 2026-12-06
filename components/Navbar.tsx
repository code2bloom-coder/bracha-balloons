"use client";

import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/content";
import { GlossBalloon } from "./balloons";
import { Button, PhoneIcon } from "./ui";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-cream/90 shadow-[0_6px_24px_-12px_rgba(43,35,64,0.3)] backdrop-blur-md" : ""
      }`}
    >
      <nav aria-label="ניווט ראשי" className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="group flex items-center gap-2.5" aria-label={`${SITE.name} – לראש הדף`}>
          <span className="block h-11 w-7 origin-bottom transition-transform duration-300 group-hover:-rotate-12">
            <GlossBalloon color="#FF6B9D" className="h-full w-full" />
          </span>
          <span className="font-display text-xl font-extrabold leading-none">{SITE.name}</span>
        </a>

        <ul className="hidden items-center gap-1 sm:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="rounded-full px-4 py-2 font-bold transition-colors hover:bg-tint-sun">
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <Button href={`tel:+${SITE.phoneIntl}`} icon={<PhoneIcon />} className="!px-5 !py-2 !text-sm max-sm:hidden">
          <span dir="ltr">{SITE.phoneDisplay}</span>
        </Button>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-soft sm:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "סגירת תפריט" : "פתיחת תפריט"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-5" aria-hidden="true">
            <span className={`absolute inset-x-0 h-[2.5px] rounded bg-ink transition-all ${open ? "top-[6px] rotate-45" : "top-0"}`} />
            <span className={`absolute inset-x-0 top-[6px] h-[2.5px] rounded bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute inset-x-0 h-[2.5px] rounded bg-ink transition-all ${open ? "top-[6px] -rotate-45" : "top-[12px]"}`} />
          </span>
        </button>
      </nav>

      {/* התפריט נשאר ב-DOM וגם כשהוא סגור: מחיקת הקישור באמצע ניווט עוצרת את הגלילה */}
      <div
        id="mobile-menu"
        className={`grid transition-all duration-300 sm:hidden ${open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <ul className="wrap pb-4">
            {NAV.map((n, i) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={`mb-2 block rounded-2xl px-4 py-3.5 font-display text-2xl font-extrabold active:bg-tint-pink ${["bg-tint-pink/60", "bg-tint-sun/60", "bg-tint-aqua/60"][i % 3]}`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
