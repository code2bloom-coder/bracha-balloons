import { useId } from "react";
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
