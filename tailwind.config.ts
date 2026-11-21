import type { Config } from "tailwindcss";

/** Palette sampled from the reference design. */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", sm: "1.5rem" },
      screens: { xl: "1170px" },
    },
    extend: {
      colors: {
        green: { DEFAULT: "#80BF63", dark: "#6CA951", light: "#E6F2E0" },
        lime: { DEFAULT: "#7DCD00", bar: "#98CC07", food: "#95C83D", badge: "#8DC21F" },
        navy: "#2D334D",
        body: "#777A8C",
        sky: "#F6FAFF",
        mist: "#DAE9EE",
        mint: "#D3F8E2",
        purple: { DEFAULT: "#9160FF", deep: "#7544E9" },
        cyan: "#00BAFF",
        pink: "#FF41C3",
        coral: { DEFAULT: "#FF736E", food: "#F8716E" },
        orange: "#FFAC00",
        edge: "#EBEEF4",
        silhouette: "#E3EAF3",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(45, 51, 77, 0.18)",
        tab: "0 12px 30px -10px rgba(45, 51, 77, 0.22)",
        circle: "0 12px 30px -14px rgba(45, 51, 77, 0.35)",
      },
      keyframes: {
        ripple: {
          "0%": { transform: "scale(1)", opacity: "0.55" },
          "100%": { transform: "scale(1.9)", opacity: "0" },
        },
      },
      animation: {
        ripple: "ripple 2.2s cubic-bezier(0.22,1,0.36,1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
