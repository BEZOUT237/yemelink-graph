import type { Config } from "tailwindcss";

// Design tokens for YEMELINK Graph.
// Palette is deliberately NOT the generic "cream + terracotta" or
// "near-black + single neon accent" AI-default. It pairs a warm ink base
// with two accents pulled directly from the brand + subject matter:
// gold (trade, light, verification) and azure (the YEMELINK brand blue).
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0D10", // base background
          raised: "#14171C",  // cards / panels
          overlay: "#1B1F26", // hovered / modal surfaces
          border: "#262B33",
        },
        paper: {
          DEFAULT: "#F6F3EC", // primary text on dark
          muted: "#9AA0AC",   // secondary text
          faint: "#5B6270",   // tertiary / disabled
        },
        gold: {
          50: "#FCF3E2",
          200: "#F4CE8E",
          400: "#E7A33E", // primary accent — trust, trade, verification
          600: "#B87C22",
        },
        azure: {
          50: "#E7F0FE",
          200: "#9CC0F7",
          400: "#3E86E8", // brand accent, used sparingly (links, focus, brand marks)
          600: "#2660B0",
        },
        signal: {
          verified: "#3FAE6B",
          pending: "#E7A33E",
          unverified: "#5B6270",
          danger: "#E15252",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        "display-xl": ["4.75rem", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "display-lg": ["3.25rem", { lineHeight: "1.05", letterSpacing: "-0.015em" }],
        "display-md": ["2.25rem", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
      },
      borderRadius: {
        xs: "6px",
        sm: "10px",
        md: "14px",
        lg: "20px",
        xl: "28px",
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 8px 24px -12px rgba(0,0,0,0.5)",
        glow: "0 0 0 1px rgba(231,163,62,0.25), 0 0 40px -8px rgba(231,163,62,0.35)",
      },
      backgroundImage: {
        "grain": "url('/graph/grain.png')",
      },
      transitionTimingFunction: {
        signature: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
