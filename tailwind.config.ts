import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: "#FBF9F4",
          100: "#F4F0E6",
          200: "#E7E0D0",
        },
        ink: {
          DEFAULT: "#14161C",
          muted: "#5C6170",
          faint: "#5A6070",
        },
        navy: {
          DEFAULT: "#1B2A4A",
          deep: "#10192E",
        },
        gold: {
          DEFAULT: "#C4A15A",
          deep: "#7A5E24",
          light: "#E8D5A3",
          glow: "#F3E6C4",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        soft: "0 18px 50px -24px rgba(20, 22, 28, 0.28)",
        card: "0 10px 30px -18px rgba(20, 22, 28, 0.22)",
        glow: "0 0 0 1px rgba(196, 161, 90, 0.25), 0 20px 50px -28px rgba(196, 161, 90, 0.45)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(ellipse 80% 60% at 70% 10%, rgba(232, 213, 163, 0.45), transparent 55%), radial-gradient(ellipse 50% 40% at 10% 80%, rgba(27, 42, 74, 0.08), transparent 50%)",
        "cta-sheen":
          "linear-gradient(135deg, #1B2A4A 0%, #24365C 55%, #1B2A4A 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
