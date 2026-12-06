import { SITE } from "@/lib/content";
import { GlossBalloon } from "./balloons";

export default function Footer() {
  return (
    <footer className="bg-ink pb-[calc(6rem+env(safe-area-inset-bottom))] pt-8 text-cream sm:pb-8">
      <div className="wrap flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="block h-10 w-7">
            <GlossBalloon color="#FF6B9D" variant="gloss" className="h-full w-full" />
          </span>
          <span className="font-display text-xl font-extrabold">{SITE.name}</span>
          <span className="text-sm text-cream/70">· {SITE.tagline}</span>
        </div>
        <p className="text-sm text-cream/70">© {new Date().getFullYear()} כל הזכויות שמורות</p>
      </div>
    </footer>
  );
}
