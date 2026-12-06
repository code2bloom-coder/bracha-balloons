"use client";

import type { ReactNode, MouseEventHandler } from "react";

export function ArrowLeft({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function MailIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  );
}

export function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

/** קו גלי ביד מתחת למילה */
export function Squiggle({ className = "", color = "#FF6B9D" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 200 22" className={className} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" aria-hidden="true" preserveAspectRatio="none">
      <path d="M4 12c14-14 22 10 36 0s22 10 36 0 22 10 36 0 22 10 36 0 22 10 46-2" />
    </svg>
  );
}

/** מעבר גלי בין סקשנים */
export function Wave({ color, className = "" }: { color: string; className?: string }) {
  return (
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`block h-10 w-full md:h-16 ${className}`} aria-hidden="true">
      <path d="M0 40C180 80 360 0 540 28s360 52 540 20 270-34 360-8V80H0Z" fill={color} />
      <path d="M0 40C180 80 360 0 540 28s360 52 540 20 270-34 360-8" fill="none" stroke="#2B2340" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

type Variant = "primary" | "ghost" | "dark" | "sun";

const variants: Record<Variant, string> = {
  primary: "bg-pop text-ink hover:bg-[#ff5a90]",
  ghost: "bg-white text-ink hover:bg-tint-pink",
  dark: "bg-ink text-cream hover:bg-[#3a3057]",
  sun: "bg-sun text-ink hover:bg-[#ffbf1f]",
};

interface ButtonProps {
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  className?: string;
  type?: "button" | "submit";
  external?: boolean;
}

export function Button({ href, onClick, children, variant = "primary", icon, className = "", type = "button", external }: ButtonProps) {
  const cls = `group sketch-r inline-flex items-center justify-center gap-2.5 border-[2.5px] border-ink px-7 py-3.5 text-base font-bold transition-all duration-200 hover:-translate-y-0.5 hover:-rotate-1 active:translate-y-0 active:scale-95 ${variants[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {icon && <span className="transition-transform duration-200 group-hover:-translate-x-1">{icon}</span>}
    </>
  );
  if (href) {
    return (
      <a href={href} onClick={onClick} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
