import type { Config } from "tailwindcss";

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  // follows the same data-theme attribute the ThemeProvider sets
  darkMode: ["selector", '[data-theme="dark"]'],

  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],

  theme: {
    extend: {
      colors: {
        void: v("c-void"),
        graphite: v("c-graphite"),
        electric: v("c-electric"),
        signal: v("c-signal"),
        soft: v("c-soft"),
        white: v("c-soft"), // white/xx follows the theme on purpose
        cyan: { neon: v("c-cyan") },
      },

      fontFamily: {
        display: ["var(--font-space)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },

      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },

  plugins: [],
};

export default config;