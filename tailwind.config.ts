import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFFAF3",
        ink: { DEFAULT: "#2B2340", soft: "#5A5075" },
        berry: "#C2255C",
        pop: "#FF6B9D",
        coral: "#FF8A5B",
        sun: "#FFC93C",
        aqua: "#3CC8D6",
        lilac: "#A98BFF",
        sky: "#5B9CFF",
        tint: { pink: "#FFE3EC", sun: "#FFF0C2", aqua: "#D4F4F7", lilac: "#ECE5FF", sky: "#DCE9FF" },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 14px 34px -14px rgba(43, 35, 64, 0.35)",
        lift: "0 22px 44px -16px rgba(43, 35, 64, 0.4)",
      },
      keyframes: {
        bob: { "0%,100%": { transform: "translateY(0) rotate(var(--r, 0deg))" }, "50%": { transform: "translateY(-12px) rotate(var(--r, 0deg))" } },
        rise: { from: { transform: "translate3d(0,0,0)" }, to: { transform: "translate3d(0,calc(-100vh - 260px),0)" } },
        sway: { from: { transform: "translateX(-16px) rotate(-6deg)" }, to: { transform: "translateX(16px) rotate(6deg)" } },
      },
      animation: {
        bob: "bob 5s ease-in-out infinite",
      },
    },
  },
  future: { hoverOnlyWhenSupported: true },
  plugins: [],
};

export default config;
