import type { Config } from "tailwindcss";
import { colors, radii, shadows, layout } from "./lib/design/tokens";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "rgb(var(--color-canvas) / <alpha-value>)",
          alt: "rgb(var(--color-canvas-alt) / <alpha-value>)",
        },
        surface: {
          DEFAULT: "rgb(var(--color-surface) / <alpha-value>)",
          raised: "rgb(var(--color-surface-raised) / <alpha-value>)",
        },
        line: {
          DEFAULT: "rgb(var(--color-line) / <alpha-value>)",
          strong: "rgb(var(--color-line-strong) / <alpha-value>)",
        },
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        faint: "rgb(var(--color-faint) / <alpha-value>)",
        violet: {
          DEFAULT: "rgb(var(--color-violet) / <alpha-value>)",
          soft: "rgb(var(--color-violet-soft) / <alpha-value>)",
        },
        blue: { DEFAULT: colors.violet, soft: colors.violetSoft },
        magenta: { DEFAULT: colors.violet, soft: colors.violetSoft },
        success: colors.success,
        warning: colors.warning,
        danger: colors.danger,
      },
      borderRadius: {
        sm: radii.sm,
        md: radii.md,
        lg: radii.lg,
        xl: radii.xl,
      },
      boxShadow: {
        panel: "var(--shadow-panel)",
        overlay: "var(--shadow-overlay)",
        "glow-violet": "var(--shadow-panel)",
        "glow-blue": "var(--shadow-panel)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        page: layout.maxWidth,
      },
      height: {
        nav: layout.navHeight,
      },
      keyframes: {
        "hub-spin": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "hub-spin-reverse": {
          from: { transform: "rotate(360deg)" },
          to: { transform: "rotate(0deg)" },
        },
        "loader-slide": {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(300%)" },
        },
        "logo-breathe": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "hub-spin": "hub-spin 60s linear infinite",
        "hub-spin-reverse": "hub-spin-reverse 90s linear infinite",
        "logo-breathe": "logo-breathe 2.4s ease-in-out infinite",
        "loader-slide": "loader-slide 1.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
